// Teste de propriedade: em vez de poucos exemplos, o fast-check gera centenas de entradas e confere uma regra que vale SEMPRE.
import assert from "node:assert/strict";
import test from "node:test";
import fc from "fast-check";
import { criarItemSchema } from "./itens.schemas.js";

test("nome com menos de 2 letras (depois de aparar) é sempre recusado, em português", () => {
  fc.assert(
    fc.property(fc.string({ maxLength: 1 }), (nome) => {
      const r = criarItemSchema.safeParse({ nome });
      assert.equal(r.success, false);
      assert.match(r.error.issues[0].message, /nome|Informe/i);
    }),
  );
});

test("nome válido (2 a 80 letras visíveis) é aceito e volta aparado", () => {
  fc.assert(
    fc.property(fc.stringMatching(/^[A-Za-zÀ-ú0-9]{2,40}$/), (nome) => {
      const r = criarItemSchema.safeParse({ nome: `  ${nome}  ` });
      assert.equal(r.success, true);
      assert.equal(r.data.nome, nome);
    }),
  );
});
