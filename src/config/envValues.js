"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
var envValues = {
    DB_NAME: process.env.DATABASE_NAME,
    DB_PASS: process.env.DATABASE_PASS,
    DB_USER: process.env.DATABASE_USER,
    DB_HOST: process.env.DATABASE_HOST,
    PORT: process.env.PORT
};
exports.default = envValues;
