require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const morgan = require("morgan");
const helmet = require("helmet");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(helmet());
app.use(
  helmet.crossOriginResourcePolicy({
    policy: "cross-origin",
  })
);
app.use(morgan("dev"));
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// const API_BASE = '/'
const API_BASE = "/api/";

// Routes - adjust paths as needed
const authRoutes = require("./routes/authRoutes");
const formRoutes = require("./routes/formroutes");
app.use(`${API_BASE}auth`, authRoutes);
app.use(`${API_BASE}form`, formRoutes);

// Default root route
app.get("/", (req, res) => {
  res.send("Backend is running...");
});

// DB connection and server start
mongoose
  .connect(process.env.DB_URL || "mongodb://localhost:27017/talkitoutwithyl", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("✅ DB Connected");
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  })
  .catch((err) => console.error("❌ DB Connection Error:", err));

module.exports = app;
