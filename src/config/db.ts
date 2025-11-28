import { Sequelize } from "sequelize";
import envValues from "./envValues.js";

const connString = envValues.DB_HOST;

const sequelize = new Sequelize(
  
  connString,
  {
    dialect: "postgres",
    logging: false,
  }
);

export default sequelize;
