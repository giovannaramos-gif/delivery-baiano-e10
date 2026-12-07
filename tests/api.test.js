import { describe, it, before, after } from "node:test";
import assert from "node:assert/strict";
import { rm } from "node:fs/promises";
import path from "node:path";
import app from "../src/app.js";

const PASTA_DADOS = path.join(import.meta.dirname, "..", "src", "dados");

describe("Testes da API Delivery Baiano", () => {
  let servidor;
  let baseUrl;
  let tokenCliente;
  const emailTeste = `teste_${Date.now()}@exemplo.com`;

  before(async () => {
    await new Promise((resolve) => {
      servidor = app.listen(0, () => {
        const { port } = servidor.address();
        baseUrl = `http://127.0.0.1:${port}`;
        resolve();
      });
    });
  });

  after(async () => {
    if (servidor) {
      await new Promise((resolve) => servidor.close(resolve));
    }
    await rm(path.join(PASTA_DADOS, "usuarios.json"), { force: true });
    await rm(path.join(PASTA_DADOS, "pedidos.json"), { force: true });
  });

  it("GET /produtos lista o cardápio (200)", async () => {
    const res = await fetch(`${baseUrl}/produtos`);
    assert.equal(res.status, 200);
    const corpo = await res.json();
    assert.equal(Array.isArray(corpo), true);
  });

  it("POST /auth/cadastro recusa cadastro sem aceitar privacidade (400)", async () => {
    const res = await fetch(`${baseUrl}/auth/cadastro`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nome: "Teste Sem Aceite",
        email: emailTeste,
        senha: "senhaSegura123",
      }),
    });
    assert.equal(res.status, 400);
  });

  it("POST /auth/cadastro cria conta válida com aceite de privacidade (201)", async () => {
    const res = await fetch(`${baseUrl}/auth/cadastro`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nome: "Cliente Teste",
        email: emailTeste,
        senha: "senhaSegura123",
        aceitouPrivacidade: true,
      }),
    });
    assert.equal(res.status, 201);
  });

  it("POST /auth/login autentica o cliente e retorna token (200)", async () => {
    const res = await fetch(`${baseUrl}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: emailTeste,
        senha: "senhaSegura123",
      }),
    });
    assert.equal(res.status, 200);
    const corpo = await res.json();
    assert.equal(typeof corpo.token, "string");
    tokenCliente = corpo.token;
  });

  it("GET /pedidos bloqueia acesso da fila da cozinha para perfil cliente (403)", async () => {
    const res = await fetch(`${baseUrl}/pedidos`, {
      headers: { Authorization: `Bearer ${tokenCliente}` },
    });
    assert.equal(res.status, 403);
  });
});
