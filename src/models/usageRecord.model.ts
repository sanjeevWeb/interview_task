// UsageRecords
// ● id (PK)
// ● userId (FK → Users.id)
// ● action (string)
// ● usedUnits (int)
// ● createdAt (timestamp)

import { DataTypes, type Sequelize } from "sequelize";

export const UsageRecordsModel = (sequelize: Sequelize) => {
  const UsageRecords = sequelize.define(
    "UsageRecords",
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
    //   planId: {   // I additionalyy added
    //     type: DataTypes.INTEGER,
    //     allowNull: false,
    //   },
      action: {
        type: DataTypes.STRING(300),
        allowNull: false,
      },
      usedUnits: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
      },
    },
    {
      tableName: "usageRecords",
      timestamps: true,
    }
  );
  return UsageRecords;
};
