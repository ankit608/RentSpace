import { Router } from "express";
import { AppDataSource } from "../config/database.js";

export const healthRouter = Router();

healthRouter.get("/", (_req, res) => {
  res.status(200).json({
    success: true,
    status: "ok",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

healthRouter.get("/ready", async (_req, res) => {
  try {
    if (!AppDataSource.isInitialized) {
      return res.status(503).json({ success: false, status: "not ready" });
    }

    await AppDataSource.query("SELECT 1");
    res.status(200).json({ success: true, status: "ready", database: "connected" });
  } catch {
    res.status(503).json({ success: false, status: "not ready", database: "disconnected" });
  }
});
