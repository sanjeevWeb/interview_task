import type { NextFunction, Request, Response } from "express";
import { UsageRecordsModel } from "../models/usageRecord.model.js";
import { where, type Model } from "sequelize";
import { PlanModel } from "../models/plans.model.js";
import { SubscriptionModel } from "../models/subscription.model.js";

export async function recordUsage(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const { userId, action, usedUnits, planId } = req.body;

    const doc = {
      userId,
      action,
      usedUnits,
      planId,
    };

    const newRecord = await UsageRecordsModel.create(doc);

    return res.json(newRecord);
  } catch (error) {
    return res.status(500).json("Something wrong");
  }
}

// Returns the user’s total usage for the current month.
// Include:
// ● total units used
// ● remaining units (monthlyQuota – totalUsed)
// ● active plan info
export async function totalUsage(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const { id } = req.params;

    const usageSoFar = await UsageRecordsModel.findOne({
      where: { userId: id },
    });

    const subs = await SubscriptionModel.findOne({
      where: { userId: id },
    });

    const plan = await PlanModel.findOne({ where: { id: subs.planId } });

    const totalUnitsUsed = usageSoFar.usedUnits;

    const remaingUnits = totalUnitsUsed - plan.monthlyQuota;

    const isPlanActive = subs.isActive;

    return res.json({ totalUnitsUsed, remaingUnits, isPlanActive });
  } catch (error) {
    return res.status(500).json("Something wrong");
  }
}

// Returns the billing summary for the current month.Include:
// ● total usage
// ● plan quota
// ● extra units (if total usage > quota)
// ● extra charges (extraUnits × extraChargePerUnit)
// ● active plan info

export async function billingSummary(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const { id } = req.params;

    const totalUsage = await UsageRecordsModel.findOne({
      where: { userId: id },
    });

    const subs = await SubscriptionModel.findOne({
      where: { userId: id },
    });

    const plan = await PlanModel.findOne({ where: { id: subs.planId } });

    const totalUnitsUsed = totalUsage.usedUnits;
    let extraUnits;
    if (totalUnitsUsed > plan.monthlyQuota) {
      extraUnits = totalUnitsUsed - plan.monthlyQuota;
    }

    let extraCharges = extraUnits ? plan.extraChargePerUnit * extraUnits : 0;

    const isPlanActive = subs.isActive;

    return res.json({
      totalUnitsUsed,
      planQuota: plan.monthlyQuota,
      extraUnits: extraUnits || 0,
      extraCharges: extraCharges || 0,
      isPlanActive,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json("Something wrong");
  }
}
