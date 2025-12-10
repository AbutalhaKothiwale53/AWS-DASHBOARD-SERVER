import express from "express";
import logger from "../utils/logger.js";

const router = express.Router();

// Accept logs from frontend (do not trust blindly in production)
router.post("/", (req, res) => {
  try {
    const { level = "info", message = "", meta = null } = req.body || {};
    const logMsg = meta ? `${message} | meta: ${JSON.stringify(meta)}` : message;
    if (level === "error") logger.error(logMsg);
    else if (level === "warn") logger.warn(logMsg);
    else logger.info(logMsg);
    res.json({ ok: true });
  } catch (err) {
    logger.error(`/api/logs error: ${err}`);
    res.status(500).json({ ok: false, error: String(err) });
  }
});

export default router;
