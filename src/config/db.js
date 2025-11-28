"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var sequelize_1 = require("sequelize");
var envValues_js_1 = require("./envValues.js");
var sequelize = new sequelize_1.Sequelize(envValues_js_1.default.DB_NAME, envValues_js_1.default.DB_USER, envValues_js_1.default.DB_PASS, {
    host: envValues_js_1.default.DB_HOST,
    dialect: "postgres",
    logging: false,
});
exports.default = sequelize;
