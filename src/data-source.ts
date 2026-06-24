import "reflect-metadata";
import "dotenv/config";
import { DataSource } from "typeorm";
import { env } from "./config/env.js";
import { Contract, Order, Payment, Property, Room, User } from "./entities/User.js";

export default new DataSource({
  type: "postgres",
  url: env.DATABASE_URL,
  synchronize: false,
  entities: [User, Property, Contract, Room, Order, Payment],
  migrations: [import.meta.dirname + "/migrations/*.{ts,js}"],
});
