
import pg from "pg";

try {
  process.loadEnvFile();
} catch (erro) {
  if (erro.code !== "ENOENT") throw erro;
}

if (!process.env.DATABASE_URL) {
  throw new Error("Falta o DATABASE_URL no .env");
}

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
  connectionTimeoutMillis: 10000,
});

pool.on("error", (erro) => {
  console.error("banco:", erro.message);
});

export default pool;
