const express = require("express");
const app = express();
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/authroutes");
const agentRoutes = require("./routes/agentRoutes");
const db = require("./utility/db");
const errorMiddleware = require("./middleware/error-middleware");

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
db();

// Routes
app.use("/api", authRoutes);
app.use("/api", agentRoutes);

// Error middleware
app.use(errorMiddleware);

// Start server
app.listen(5000, () => {
  console.log("🚀 Server running on port 5000");
});
