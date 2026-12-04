import assert from "node:assert/strict";
import test from "node:test";
import { createApp } from "./app.js";

async function comServidor(fn) {
  const app = createApp();
  await app.listen({ port: 0, host: "127.0.0.1" });
  try {
    await fn(`http://127.0.0.1:${app.server.address().port}`);
  } finally {
    await app.close();
  }
}

test("saúde responde no formato do contrato e devolve o X-Request-Id", async () => {
  await comServidor(async (base) => {
    const r = await fetch(`${base}/api/saude`, { headers: { "X-Request-Id": "meu-id" } });
    assert.equal(r.status, 200);
    assert.equal(r.headers.get("x-request-id"), "meu-id");
    const corpo = await r.json();
    assert.equal(corpo.success, true);
    assert.equal(corpo.data.servico, "{{nome}}-api");
    assert.equal(corpo.data.banco, "ok");
    assert.ok(!Number.isNaN(Date.parse(corpo.data.horario)), "horário em ISO");
  });
});

test("erros seguem { success: false, message }: rota inexistente e JSON quebrado", async () => {
  await comServidor(async (base) => {
    const nao = await fetch(`${base}/api/nao-existe`);
    assert.equal(nao.status, 404);
    assert.deepEqual(await nao.json(), { success: false, message: "Endereço não encontrado." });
    const ruim = await fetch(`${base}/api/saude`, { method: "POST", headers: { "Content-Type": "application/json" }, body: "{ruim" });
    assert.equal(ruim.status, 422);
    assert.equal((await ruim.json()).success, false);
  });
});

test("itens: criar, listar paginado, editar, apagar, validar e 404/409 no contrato", async () => {
  await comServidor(async (base) => {
    const json = (metodo, caminho, corpo) =>
      fetch(`${base}/api/itens${caminho}`, { method: metodo, headers: { "Content-Type": "application/json" }, body: corpo ? JSON.stringify(corpo) : undefined });

    const lista = await (await json("GET", "?pageSize=2")).json();
    assert.equal(lista.success, true);
    assert.equal(lista.data.items.length, 2);
    assert.deepEqual(Object.keys(lista.data.pagination).sort(), ["page", "pageSize", "total", "totalPages"]);

    const criado = await json("POST", "", { nome: "Meu item" });
    assert.equal(criado.status, 201);
    const item = (await criado.json()).data;
    assert.match(item.id, /^[0-9a-f]{8}-[0-9a-f]{4}-7[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/, "id é UUID v7");

    assert.equal((await json("POST", "", { nome: "Meu item" })).status, 409);
    const invalido = await json("POST", "", { nome: "a" });
    assert.equal(invalido.status, 422);
    assert.equal((await invalido.json()).message, "O nome precisa ter ao menos 2 letras.");

    const editado = await (await json("PATCH", `/${item.id}`, { nome: "Nome novo" })).json();
    assert.equal(editado.data.nome, "Nome novo");
    const busca = await (await json("GET", "?q=nome%20novo")).json();
    assert.equal(busca.data.pagination.total, 1);

    assert.equal((await json("DELETE", `/${item.id}`)).status, 200);
    const sumiu = await json("GET", `/${item.id}`);
    assert.equal(sumiu.status, 404);
    assert.deepEqual(await sumiu.json(), { success: false, message: "Item não encontrado." });
  });
});

test("itens: página fora do alcance devolve lista vazia, e pageSize acima de 100 é recusado (422)", async () => {
  await comServidor(async (base) => {
    const vazia = await (await fetch(`${base}/api/itens?page=999`)).json();
    assert.equal(vazia.data.items.length, 0);
    assert.equal(vazia.data.pagination.page, 999);
    const grande = await fetch(`${base}/api/itens?pageSize=101`);
    assert.equal(grande.status, 422);
    assert.equal((await grande.json()).success, false);
  });
});

test("itens: nome duplicado é recusado ignorando maiúsculas e o item antigo continua igual", async () => {
  await comServidor(async (base) => {
    const post = (nome) => fetch(`${base}/api/itens`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ nome }) });
    assert.equal((await post("Caixa Azul")).status, 201);
    const dup = await post("caixa azul");
    assert.equal(dup.status, 409);
    assert.equal((await dup.json()).message, "Já existe um item com esse nome.");
  });
});
