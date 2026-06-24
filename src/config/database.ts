import "reflect-metadata";
import { DataSource } from "typeorm";
import { Contract, Order, Payment, Property, Room, User } from "../entities/User.js";
import { env } from "./env.js";
import { logger } from "./logger.js";

export const AppDataSource = new DataSource({
  type: "postgres",
  url: env.DATABASE_URL,
  synchronize: false,
  entities: [User, Property, Contract, Room, Order, Payment],  migrations: [import.meta.dirname + "/../migrations/**/*.{ts,js}"],
});

export async function initializeDatabase(): Promise<void> {
  if (AppDataSource.isInitialized) return;

  await AppDataSource.initialize();

  const applied = await AppDataSource.runMigrations();
  if (applied.length > 0) {
    logger.info(
      { migrations: applied.map((m) => m.name) },
      "Applied database migrations",
    );
  }

  logger.info("PostgreSQL connected via TypeORM");
}

export async function closeDatabase(): Promise<void> {
  if (!AppDataSource.isInitialized) return;

  await AppDataSource.destroy();
  logger.info("PostgreSQL connection closed");
}
