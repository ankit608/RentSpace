import "reflect-metadata";
import "dotenv/config";
import { DataSource } from "typeorm";
import { env } from "./config/env.js";
import { User } from "./entities/User.js";

export default new DataSource({
  type: "postgres",
  url: env.DATABASE_URL,
  synchronize: false,
  entities: [User],
  migrations: [import.meta.dirname + "/migrations/*.{ts,js}"],
});
