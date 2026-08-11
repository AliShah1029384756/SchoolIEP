const express = require("express");
const cors = require("cors");

const iepRoutes = require("./routes/iepRoutes");
const studentRoutes = require("./routes/studentRoutes");
const goalRoutes = require("./routes/goalRoutes");
const parentRoutes = require("./routes/parentRoutes");
const progressRoutes = require("./routes/progressRoutes");

const app = express();

const allowedOrigin = process.env.CORS_ORIGIN || "http://localhost:5173";
app.use(cors({ origin: allowedOrigin }));
app.use(express.json({ limit: "2mb" }));

app.get("/health", (req, res) => {
  res.json({ status: "ok", service: "SchoolIEP API" });
});

app.use("/api/ieps", iepRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/goals", goalRoutes);
app.use("/api/parents", parentRoutes);
app.use("/api/progress", progressRoutes);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ message: err.message || "Internal server error" });
});

module.exports = app;
