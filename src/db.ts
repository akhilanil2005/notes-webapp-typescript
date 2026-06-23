import { Pool } from "pg";

export const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "notes_db",
  password: "Akhil@123",
  port: 5432,
});