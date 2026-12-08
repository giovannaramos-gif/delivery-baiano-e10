import { Router } from "express";
import { autenticar } from "../middlewares/autenticar.js";
import { autorizar } from "../middlewares/autorizar.js";
import * as pedidoServico from "../services/pedidoService.js";

const rotas = Router();

// Rota protegida para admin (exportação em CSV):
rotas.get("/relatorios/vendas.csv", autenticar, autorizar("admin"), async (req, res, next) => {
  try {
    const pedidos = await pedidoServico.listarTodos();
    const linhas = [
      "id,cliente,bairro,hora,total",
      ...pedidos.map((p) => `${p.id},"${p.cliente}","${p.bairro}",${p.hora ?? p.criadoEm ?? ""},${p.total}`),
    ];
    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.send(linhas.join("\n"));
  } catch (erro) {
    next(erro);
  }
});

export default rotas;
