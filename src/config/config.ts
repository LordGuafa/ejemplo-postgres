import dotenv from "dotenv";
import { Pool } from "pg";

dotenv.config();

const parsePort = (value: string | undefined, fallback: number): number => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
};

export const config = {
  appPort: parsePort(process.env.PORT, 3000),
  db: {
    user: process.env.POSTGRES_USER ?? process.env.DB_USER ?? "postgres",
    host: process.env.POSTGRES_HOST ?? process.env.DB_HOST ?? "localhost",
    database: process.env.POSTGRES_DB ?? process.env.DB_NAME ?? "app_db",
    password:
      process.env.POSTGRES_PASSWORD ?? process.env.DB_PASSWORD ?? "postgres",
    port: parsePort(process.env.POSTGRES_PORT ?? process.env.DB_PORT, 5432),
  },
};

export const pool = new Pool(config.db);
