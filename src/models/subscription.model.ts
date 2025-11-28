// Subscriptions
// ● id (PK)
// ● userId (FK → Users.id)
// ● planId (FK → Plans.id)
// ● startDate (date)● isActive (boolean)

import { DataTypes, type Sequelize } from "sequelize";

export const SubscriptionModel = (sequelize: Sequelize) => {
  const Subscription = sequelize.define(
    "Subscription",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
      },
      userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      planId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      startDate: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
      isActive: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true,
      },
    },
    {
      tableName: "subscription",
      timestamps: true,
    }
  );
  return Subscription;
};
