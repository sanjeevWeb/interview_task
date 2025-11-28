import express from "express";
import sequelize from "./config/db.js";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

//Routes middleware

async function startServer() {
  try {
    await sequelize.authenticate();
    console.log("Database connected successfully");
    app.listen(PORT, () => {
      console.log("server is running on port 5000");
    });
  } catch (error) {
    console.error("Unable to connect to database", error);
    process.exit(1);
  }
}

startServer();
