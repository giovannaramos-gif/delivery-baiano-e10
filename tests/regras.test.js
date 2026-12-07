import { describe, it } from "node:test";
import assert from "node:assert/strict";
import * as regras from "../src/regras.js";

describe("Regras de negócio do Delivery Baiano", () => {
  it("calcula o subtotal dos valores", () => {
    assert.equal(regras.calcularSubtotal([1200, 600], [2, 1]), 3000);
  });

  it("retorna taxa 0 para bairro fora da área", () => {
    assert.equal(regras.calcularTaxa("Lua"), 0);
  });

  it("aplica desconto PRIMEIRA10 na primeira compra", () => {
    assert.equal(regras.calcularDesconto(3000, "PRIMEIRA10", true), 300);
  });

  it("não aplica PRIMEIRA10 quando não é a primeira compra", () => {
    assert.equal(regras.calcularDesconto(3000, "PRIMEIRA10", false), 0);
  });

  it("aceita pedido às 11h dentro do horário", () => {
    assert.equal(regras.dentroDoHorario(11), true);
  });

  it("recusa pedido às 22h em ponto", () => {
    assert.equal(regras.dentroDoHorario(22), false);
  });

  it("calcula subtotal a partir dos itens do cardápio", () => {
    assert.equal(regras.subtotalDosItens([{ id: 1, qtd: 2 }, { id: 6, qtd: 1 }]), 3000);
  });

  it("aceita pedido comum dentro do horário, área e valor mínimo", () => {
    const pedido1 = {
      itens: [{ id: 1, qtd: 2 }, { id: 2, qtd: 1 }, { id: 6, qtd: 1 }],
      bairro: "Barra",
      hora: 12,
      primeiraCompra: false,
      cupom: "",
    };
    assert.equal(regras.motivoDaRecusa(pedido1), "");
    assert.equal(regras.calcularTotal(pedido1), 4600);
  });

  it("aceita pedido no limite do valor mínimo com cupom PRIMEIRA10", () => {
    const pedido2 = {
      itens: [{ id: 5, qtd: 2 }],
      bairro: "Rio Vermelho",
      hora: 19,
      primeiraCompra: true,
      cupom: "PRIMEIRA10",
    };
    assert.equal(regras.motivoDaRecusa(pedido2), "");
    assert.equal(regras.calcularTotal(pedido2), 3200);
  });

  it("recusa pedido abaixo do mínimo de R$ 30,00 em itens", () => {
    const pedido3 = {
      itens: [{ id: 1, qtd: 1 }, { id: 6, qtd: 1 }],
      bairro: "Pituba",
      hora: 12,
      primeiraCompra: false,
      cupom: "",
    };
    assert.equal(regras.motivoDaRecusa(pedido3), "abaixo do mínimo de R$ 30,00 em itens");
  });

  it("recusa pedido fora do horário (22h em ponto)", () => {
    const pedido4 = {
      itens: [{ id: 3, qtd: 1 }],
      bairro: "Itapuã",
      hora: 22,
      primeiraCompra: false,
      cupom: "",
    };
    assert.equal(regras.motivoDaRecusa(pedido4), "pedidos só das 11h às 22h");
  });

  it("recusa pedido para bairro fora da área de entrega", () => {
    const pedido5 = {
      itens: [{ id: 4, qtd: 1 }],
      bairro: "Liberdade",
      hora: 13,
      primeiraCompra: false,
      cupom: "",
    };
    assert.equal(regras.motivoDaRecusa(pedido5), "não entregamos em Liberdade");
  });
});
