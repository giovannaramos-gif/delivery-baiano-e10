import fs from "node:fs/promises";
import path from "node:path";

const PASTA = path.resolve("data");
const ARQUIVO = path.join(PASTA, "usuarios.json");

export async function listar() {
    try {
    const conteudo = await fs.readFile(ARQUIVO, "utf-8");
    return JSON.parse(conteudo);
    } catch (erro) {
    if (erro.code === "ENOENT") return [];
    throw erro;
    }
}

export async function buscarPorEmail(email) {
    const usuarios = await listar();
    return usuarios.find((usuario) => usuario.email === email);
}

export async function buscarPorId(id) {
    const usuarios = await listar();
    return usuarios.find((usuario) => usuario.id === id);
}

export async function salvar(dados) {
    const usuarios = await listar();
    const maiorId = usuarios.reduce((max, u) => (u.id > max ? u.id : max), 0);
    const novo = {
    id: maiorId + 1,
    ...dados,
    criadoEm: new Date().toISOString(),
    };
    usuarios.push(novo);
    await fs.mkdir(PASTA, { recursive: true });
    await fs.writeFile(ARQUIVO, JSON.stringify(usuarios, null, 2));
    return novo;
}

export async function anonimizar(id) {
  const usuarios = await listar();
  const usuario = usuarios.find((u) => u.id === id);
  if (!usuario) return;
  usuario.nome = "Cliente removido";
  usuario.email = null;
  usuario.telefone = null;
  delete usuario.senhaHash;
  delete usuario.consentimento;
  usuario.removidoEm = new Date().toISOString();
  await fs.writeFile(ARQUIVO, JSON.stringify(usuarios, null, 2), "utf-8");
}
