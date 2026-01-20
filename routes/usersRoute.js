import express from "express";
import { connectToMongoDB } from "../data/connection.js";
import "dotenv/config";

const users = express();

users.get("/", async (req, res) => {
  try {
    const db = await connectToMongoDB(
      process.env.URI_MONGO,
      process.env.DB_NAME,
    );
    const users = await db.collection("users").find().toArray();
    res.status(200).json(users);
  } catch (err) {
    console.error(err.massage);
  }
});

export default users;
