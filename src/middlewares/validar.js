// src/middlewares/validar.js - valida campos obrigatórios e tipos antes dos controllers
import { ErroValidacao } from "../erros.js";

export function validarCadastro(req, res, next) {
  const corpo = req.body ?? {};
  const { nome, email, telefone, senha } = corpo;
  if (typeof nome !== "string" || nome.trim().length < 2) {
    throw new ErroValidacao("nome é obrigatório (mínimo 2 caracteres)");
  }
  if (typeof email !== "string" || !email.includes("@")) {
    throw new ErroValidacao("e-mail inválido");
  }
  if (typeof senha !== "string" || senha.length < 8) {
    throw new ErroValidacao("a senha precisa de pelo menos 8 caracteres");
  }
  if (corpo.aceitouPrivacidade !== true) {
    throw new ErroValidacao("para criar a conta, aceite o aviso de privacidade");
  }

  req.body = {
    nome,
    email,
    telefone: telefone || undefined,
    senha: corpo.senha,
    aceitouPrivacidade: true,
  };
  next();
}

export function validarLogin(req, res, next) {
  const { email, senha } = req.body ?? {};
  if (typeof email !== "string" || !email.trim() || typeof senha !== "string" || !senha) {
    throw new ErroValidacao("informe e-mail e senha");
  }
  next();
}

export function validarPedido(req, res, next) {
  const { cliente, bairro, itens } = req.body ?? {};
  if (typeof cliente !== "string" || !cliente.trim()) {
    throw new ErroValidacao("informe o nome do cliente");
  }
  if (typeof bairro !== "string" || !bairro.trim()) {
    throw new ErroValidacao("informe o bairro de entrega");
  }
  if (!Array.isArray(itens) || itens.length === 0) {
    throw new ErroValidacao("o pedido precisa de pelo menos um item");
  }
  for (const item of itens) {
    if (!Number.isInteger(Number(item.id)) || !Number.isInteger(Number(item.qtd)) || Number(item.qtd) <= 0) {
      throw new ErroValidacao("cada item precisa de id e quantidade inteira positiva");
    }
  }
  next();
}
