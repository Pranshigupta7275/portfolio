import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import mongoose from "mongoose";

const app = express();
const PORT = process.env.PORT || 5000;

await mongoose.connect(process.env.MONGODB_URI);
console.log("MongoDB connected");

// Middleware runs on every request, in the order listed.
app.use(helmet());                                  // secure HTTP headers
app.use(cors({ origin: "http://localhost:5173" })); // allow the frontend to call this API
app.use(express.json({ limit: "100kb" }));          // parse JSON bodies, with a size limit

// Routes
app.get("/api/health", (req, res) => {
  res.json({ success: true, data: { status: "ok" } });
});

app.get("/api/ping", (req, res) => {
  res.json({ success: true, data: { pong: true } });
});

// Runs only if no route above matched
app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});