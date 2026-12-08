// src/rotas/pedidos.js - rotas de pedidos com autenticação, validação e controle de perfil
import { Router } from "express";
import { autenticar } from "../middlewares/autenticar.js";
import { autorizar } from "../middlewares/autorizar.js";
import { validarPedido } from "../middlewares/validar.js";
import * as pedidoService from "../services/pedidoService.js";

const router = Router();

// Apenas cliente autenticado cria pedido válido (e vincula ao próprio usuario.id)
router.post("/", autenticar, autorizar("cliente"), validarPedido, async (req, res, next) => {
  try {
    const pedido = await pedidoService.criarPedido(req.body, req.usuario);
    res.status(201).json(pedido);
  } catch (erro) {
    next(erro);
  }
});

// Fila da cozinha (e admin):
router.get("/", autenticar, autorizar("cozinha", "admin"), async (req, res, next) => {
  try {
    const pedidos = await pedidoService.listarTodos();
    res.json(pedidos);
  } catch (erro) {
    next(erro);
  }
});

// Pedidos do próprio cliente logado:
router.get("/meus", autenticar, autorizar("cliente"), async (req, res, next) => {
  try {
    const pedidos = await pedidoService.listarPorUsuario(req.usuario.id);
    res.json(pedidos);
  } catch (erro) {
    next(erro);
  }
});

// Cliente vê apenas o próprio pedido; cozinha e admin veem qualquer um
router.get("/:id", autenticar, async (req, res, next) => {
  try {
    const pedido = await pedidoService.buscarPedido(Number(req.params.id), req.usuario);
    res.json(pedido);
  } catch (erro) {
    next(erro);
  }
});

// Apenas cozinha ou admin alteram o status do pedido
router.patch("/:id/status", autenticar, autorizar("cozinha", "admin"), async (req, res, next) => {
  try {
    const pedido = await pedidoService.mudarStatus(Number(req.params.id), req.body.status);
    res.json(pedido);
  } catch (erro) {
    next(erro);
  }
});

export default router;
