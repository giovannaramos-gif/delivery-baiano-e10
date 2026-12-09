
import pool from "./db.js";

try {
  const { rows } = await pool.query(
    "SELECT now() AS agora, current_database() AS banco"
  );

  console.log("Conectou no banco:", rows[0].banco);
  console.log("Horário:", rows[0].agora.toLocaleString("pt-BR"));

  const tabelas = await pool.query(
    "SELECT table_name FROM information_schema.tables WHERE table_schema = 'public' ORDER BY 1"
  );

  console.log(
    "Tabelas:",
    tabelas.rows.map((t) => t.table_name).join(", ") || "nenhuma"
  );
} catch (erro) {
  console.log("Não conectou:", erro.message || erro.code);
} finally {
  await pool.end();
}
