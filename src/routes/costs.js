import express from "express";
import { getCosts } from "../services/awsService.js";
import logger from "../utils/logger.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const granularity = (req.query.granularity || "DAILY").toUpperCase();
    const customStart = req.query.start;
    const customEnd = req.query.end;

    let start, end;
    if (customStart && customEnd) {
      start = customStart;
      end = customEnd;
    } else {
      end = new Date().toISOString().split("T")[0];
      start = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0];
    }

    logger.info(`API /api/costs called - ${start} to ${end} (${granularity})`);
    const data = await getCosts({ start, end, granularity });
    res.json({ ok: true, data, granularity, start, end });
  } catch (err) {
    logger.error(`/api/costs error: ${err}`);
    res.status(500).json({ ok: false, error: String(err) });
  }
});

export default router;
