// Exemplos que travam cada regra do schema (e as mensagens em português que o usuário lê).
import assert from "node:assert/strict";
import test from "node:test";
import { atualizarItemSchema, criarItemSchema, listarItensSchema, primeiraMensagem } from "./itens.schemas.js";

const mensagem = (schema, dados) => {
  const r = schema.safeParse(dados);
  return r.success ? null : primeiraMensagem(r.error);
};

test("criar: nome é obrigatório, de 2 a 80 letras, e a mensagem diz qual regra quebrou", () => {
  assert.equal(mensagem(criarItemSchema, {}), "Informe o nome.");
  assert.equal(mensagem(criarItemSchema, { nome: "a" }), "O nome precisa ter ao menos 2 letras.");
  assert.equal(mensagem(criarItemSchema, { nome: "a".repeat(81) }), "O nome pode ter até 80 letras.");
  assert.equal(mensagem(criarItemSchema, { nome: "ab" }), null);
  assert.equal(mensagem(criarItemSchema, { nome: "a".repeat(80) }), null);
});

test("criar: descrição até 300 letras, ativo começa verdadeiro e nome vem aparado", () => {
  assert.equal(mensagem(criarItemSchema, { nome: "ok", descricao: "d".repeat(301) }), "A descrição pode ter até 300 letras.");
  const r = criarItemSchema.parse({ nome: "  Caixa  " });
  assert.equal(r.nome, "Caixa");
  assert.equal(r.ativo, true);
});

test("atualizar: todos os campos são opcionais, mas os que vierem seguem as mesmas regras", () => {
  assert.deepEqual(atualizarItemSchema.parse({}), {});
  assert.equal(mensagem(atualizarItemSchema, { nome: "a" }), "O nome precisa ter ao menos 2 letras.");
  assert.equal(atualizarItemSchema.parse({ ativo: false }).ativo, false);
});

test("listar: padrões (página 1, 20 por página), limites (1 a 100) e conversão de texto para número", () => {
  assert.deepEqual(listarItensSchema.parse({}), { page: 1, pageSize: 20 });
  assert.deepEqual(listarItensSchema.parse({ page: "3", pageSize: "100", q: "  caixa " }), { page: 3, pageSize: 100, q: "caixa" });
  assert.notEqual(mensagem(listarItensSchema, { page: "0" }), null);
  assert.notEqual(mensagem(listarItensSchema, { pageSize: "101" }), null);
  assert.notEqual(mensagem(listarItensSchema, { pageSize: "0" }), null);
  assert.notEqual(mensagem(listarItensSchema, { q: "x".repeat(81) }), null);
});
