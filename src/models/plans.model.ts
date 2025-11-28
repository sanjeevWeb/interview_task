import { DataTypes, Sequelize } from "sequelize";

// // create interface later
// ● id (PK)
// ● name
// ● monthlyQuota (int) — max units allowed per month
// ● extraChargePerUnit (decimal) — cost for each unit over the quota

export const PlanModel = (sequelize: Sequelize) => {
  const Plans = sequelize.define(
    "Plans",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
      },
      name: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      monthlyQuota: {
        type: DataTypes.INTEGER,
        defaultValue: 100,
      },
      extraChargePerUnit: {
        type: DataTypes.FLOAT,
        defaultValue: 0,
      },
    },
    {
      tableName: "plans",
      timestamps: true,
    }
  );
  return Plans;
};
