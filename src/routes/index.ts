import { Router } from "express";
import { healthRouter } from "./health.routes.js";

export const apiRouter = Router();

apiRouter.get("/", (_req, res) => {
  res.json({
    success: true,
    message: "RentSpace API",
    version: "1.0.0",
  });
});

apiRouter.use("/health", healthRouter);
