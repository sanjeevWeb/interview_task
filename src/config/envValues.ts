import * as dotenv from "dotenv";
dotenv.config()

const envValues = {
  DB_NAME: process.env.DATABASE_NAME,
  DB_PASS: process.env.DATABASE_PASS,
  DB_USER: process.env.DATABASE_USER,
  DB_HOST: process.env.DATABASE_HOST,
  PORT: process.env.PORT
};

export default envValues as any; 
