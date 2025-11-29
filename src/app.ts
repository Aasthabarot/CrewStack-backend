import express, { Application } from "express";
import dotenv from "dotenv";
import cors from "cors";

import connectDB from "./config/db";
import routes from "./routes";

dotenv.config();

const app: Application = express();

// Middlewares
app.use(express.json());
app.use(cors());

// Database connection
connectDB();

// Routes
app.use("/api", routes);

// Default
app.get("/", (req, res) => {
  res.send("CrewStack Backend (TypeScript) is running...");
});

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
