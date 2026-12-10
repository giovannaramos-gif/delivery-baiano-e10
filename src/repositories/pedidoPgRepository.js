
import pool from "../db.js";

function paraPedido(linha) {
  if (!linha) return undefined;

  return {
    id: linha.id,
    usuarioId: linha.usuario_id,
    cliente: linha.cliente,
    bairro: linha.bairro,
    hora: linha.hora,
    itens: linha.itens,
    total: linha.total_centavos,
    status: linha.status,
    criadoEm: linha.criado_em,
  };
}

export async function listar() {
  const { rows } = await pool.query(
    "SELECT * FROM pedidos ORDER BY id"
  );
  return rows.map(paraPedido);
}

export async function buscarPorId(id) {
  const { rows } = await pool.query(
    "SELECT * FROM pedidos WHERE id = $1",
    [id]
  );
  return paraPedido(rows[0]);
}

export async function salvar(dados) {
  const { rows } = await pool.query(
    `INSERT INTO pedidos
      (usuario_id, cliente, bairro, hora, itens, total_centavos)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING *`,
    [
      dados.usuarioId,
      dados.cliente,
      dados.bairro,
      dados.hora,
      JSON.stringify(dados.itens),
      dados.total,
    ]
  );

  return paraPedido(rows[0]);
}

export async function atualizarStatus(id, status) {
  const { rows } = await pool.query(
    `UPDATE pedidos
     SET status = $1
     WHERE id = $2
     RETURNING *`,
    [status, id]
  );

  return paraPedido(rows[0]);
}

export async function anonimizarCliente(usuarioId) {
  const { rowCount } = await pool.query(
    `UPDATE pedidos
     SET cliente = 'Cliente removido'
     WHERE usuario_id = $1`,
    [usuarioId]
  );

  return rowCount;
}
