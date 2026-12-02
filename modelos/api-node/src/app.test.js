import assert from "node:assert/strict";
import test from "node:test";
import { createApp } from "./app.js";

async function comServidor(fn) {
  const servidor = createApp().listen(0);
  try {
    await fn(`http://127.0.0.1:${servidor.address().port}`);
  } finally {
    await new Promise((r) => servidor.close(r));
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
