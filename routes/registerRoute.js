import express from "express";
import middleware from "../middleware/middleware.js";
import { connectToMongoDB } from "../data/connection.js";
import "dotenv/config";

const registerRoute = express();

registerRoute.post("/", middleware, async (req, res) => {
  try {
    const userInput = req.body;
    const db = await connectToMongoDB(
      process.env.URI_MONGO,
      process.env.DB_NAME,
    );
    await db.collection("users").insertOne(userInput);
    return res.status(200).json(userInput);
  } catch (err) {
    console.error(err.massage);
  }
});

export default registerRoute;
