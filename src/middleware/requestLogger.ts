import type { RequestHandler } from "express";
import pinoHttp from "pino-http";
import { randomUUID } from "node:crypto";
import { logger } from "../config/logger.js";

export const requestLogger: RequestHandler = pinoHttp({
  logger,
  genReqId: (req, res) => {
    const existingId = req.headers["x-request-id"];
    if (typeof existingId === "string" && existingId.length > 0) {
      return existingId;
    }

    const id = randomUUID();
    res.setHeader("x-request-id", id);
    return id;
  },
  customSuccessMessage: (req, res) => {
    return `${req.method} ${req.url} completed with ${res.statusCode}`;
  },
  customErrorMessage: (req, res, err) => {
    return `${req.method} ${req.url} failed with ${res.statusCode}: ${err.message}`;
  },
});
