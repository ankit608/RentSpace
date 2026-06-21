import "reflect-metadata";
import { createServer } from "node:http";
import { createApp } from "./app.js";
import { closeDatabase, initializeDatabase } from "./config/database.js";
import { env } from "./config/env.js";
import { logger } from "./config/logger.js";

const app = createApp();
const server = createServer(app);

const shutdownSignals: NodeJS.Signals[] = ["SIGTERM", "SIGINT"];

function shutdown(signal: NodeJS.Signals): void {
  logger.info({ signal }, "Received shutdown signal");

  server.close(async (err) => {
    if (err) {
      logger.error({ err }, "Error during server shutdown");
      process.exit(1);
    }

    await closeDatabase();
    logger.info("HTTP server closed");
    process.exit(0);
  });

  setTimeout(() => {
    logger.error("Forced shutdown after timeout");
    process.exit(1);
  }, 10_000).unref();
}

for (const signal of shutdownSignals) {
  process.on(signal, () => shutdown(signal));
}

process.on("uncaughtException", (err) => {
  logger.fatal({ err }, "Uncaught exception");
  process.exit(1);
});

process.on("unhandledRejection", (reason) => {
  logger.fatal({ err: reason }, "Unhandled rejection");
  process.exit(1);
});

async function bootstrap(): Promise<void> {
  await initializeDatabase();

  server.listen(env.PORT, env.HOST, () => {
    logger.info(
      { port: env.PORT, host: env.HOST, env: env.NODE_ENV },
      "Server started",
    );
  });
}

bootstrap().catch((err: unknown) => {
  logger.fatal({ err }, "Failed to start server");
  process.exit(1);
});
