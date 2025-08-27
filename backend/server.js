import express from "express";
import dotenv from "dotenv";
import path from "path";

import { connectDB } from "./config/db.js";

import questionRoutes from "./api/questions/question.route.js"

dotenv.config();

const app = express();
const port = process.env.PORT || 8000;

// Gets the absolute path of the current working dir
const __dirname = path.resolve();

app.use(express.json()); // allows us to accept JSON data in the req.body

app.use("/api/questions", questionRoutes);

if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "frontend/dist")));
  app.get("*", (req, res) => {
    res.sendFile(path.resolve(__dirname, "frontend", "dist", "index.html"))
  })
}

app.listen(port, async () => {
  await connectDB();
  console.log("Server started at http://localhost:" + port);
})
