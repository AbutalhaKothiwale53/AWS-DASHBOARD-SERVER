import "dotenv/config";
import express from "express";
import cors from "cors";
import costsRoute from "./routes/costs.js";
import logsRoute from "./routes/logs.js";
import logger from "./utils/logger.js";

// console.log("AWS_PROFILE:", process.env.AWS_PROFILE);
// console.log("AWS_REGION:", process.env.AWS_REGION);

const app = express();
app.use(cors());
app.use(express.json());

// API routes
app.use("/api/costs", costsRoute);
app.use("/api/logs", logsRoute);

// Health
app.get("/api/health", (req, res) => res.json({ ok: true }));

// Basic request logging
app.use((req, res, next) => {
  logger.info(`HTTP ${req.method} ${req.url}`);
  next();
});

const port = process.env.PORT || 3001;
app.listen(port, () => logger.info(`Server listening on http://localhost:${port}`));
