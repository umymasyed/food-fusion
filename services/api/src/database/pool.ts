import { Pool } from "pg";
let instance: Pool | undefined;
export function database() {
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL not configured");
  return instance ??= new Pool({ connectionString: process.env.DATABASE_URL, connectionTimeoutMillis: 3000, max: 5 });
}
export async function closeDatabase() { await instance?.end(); instance = undefined; }
