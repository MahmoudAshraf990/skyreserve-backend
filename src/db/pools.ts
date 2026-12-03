import "dotenv/config"

import { Pool } from "pg";

if (!process.env.POSTGRES_PASSWORD) {
	throw new Error("POSTGRES_PASSWORD is missing")
}

export const pool = new Pool({
	host: "127.0.0.1",
	port: Number(process.env.DB_PORT ?? 5434),
	user: "skyreserve",
	password: process.env.POSTGRES_PASSWORD,
	database: "skyreserve",
	max: 10,
});
