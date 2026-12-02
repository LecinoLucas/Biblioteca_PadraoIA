import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { conferirProjeto } from "./les-check.mjs";
import { gravarBase, lerBase, novosErros } from "./nucleo.mjs";

const CLI = path.join(path.dirname(fileURLToPath(import.meta.url)), "les-check.mjs");

function projeto(arquivos) {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "les-"));
  const base = { "AGENTS.md": "# LES v3\n", "CLAUDE.md": "@AGENTS.md\n", "docs/decisoes/0001.md": "x" };
  for (const [rel, texto] of Object.entries({ ...base, ...arquivos })) {
    fs.mkdirSync(path.dirname(path.join(raiz, rel)), { recursive: true });
    fs.writeFileSync(path.join(raiz, rel), texto);
  }
  return raiz;
}
const regras = (raiz, opcoes) => conferirProjeto(raiz, opcoes).map((v) => `${v.regra}:${v.nivel}:${v.arquivo}`).sort();

test("projeto limpo não tem violação", () => {
  const raiz = projeto({ "src/a.js": "export const a = 1;\n", "src/tokens.css": ":root { --app: #000; }\n", "src/x.css": "a { color: var(--fg); }\n" });
  assert.deepEqual(regras(raiz), []);
});

test("LES-01 tamanho: 301 linhas é aviso, 501 é erro", () => {
  const raiz = projeto({ "src/medio.js": "a\n".repeat(301), "src/grande.js": "a\n".repeat(501) });
  assert.deepEqual(regras(raiz), ["LES-01:aviso:src/medio.js", "LES-01:erro:src/grande.js"]);
});

test("LES-02/03 camadas: interior de outro módulo e rota importando repositório", () => {
  const raiz = projeto({
    "src/modules/a/a.service.js": 'import { x } from "../b/b.repository.js";\nimport { y } from "../b/index.js";\nimport { z } from "../shared/util.js";\n',
    "src/modules/a/a.routes.js": 'import { r } from "./a.repository.js";\n',
  });
  assert.deepEqual(regras(raiz), ["LES-02:erro:src/modules/a/a.service.js", "LES-03:erro:src/modules/a/a.routes.js"]);
});

test("LES-04 cores: #hex, rgb() e hsl() fora do tokens.css; token, comentário, link e texto passam", () => {
  const raiz = projeto({
    "src/tokens.css": ":root { --a: #fff; --b: rgb(0 0 0); }\n",
    "src/tela.css": "a { color: #ff0000; }\nb { color: var(--fg); }\n/* #123456 */\nc { background: rgba(0, 0, 0, .5); }\nd { color: #aaa; } /* les-ok */\n",
    "src/Tela.jsx": 'export const T = () => <a href="#topo" style={{ color: "#fff" }}>Pedido #123</a>;\n',
  });
  assert.deepEqual(regras(raiz).sort(), ["LES-04:erro:src/Tela.jsx", "LES-04:erro:src/tela.css", "LES-04:erro:src/tela.css"]);
});

test("LES-05 erro da API fora do formato", () => {
  const raiz = projeto({
    "src/api.js": 'res.status(404).json({ error: "x" });\nres.status(422).json({ success: false, message: "ok" });\nres.status(500).json({\n  success: false,\n  message: "ok",\n});\nres.status(400).json({ message: "falta success" });\n',
  });
  assert.deepEqual(regras(raiz), ["LES-05:erro:src/api.js", "LES-05:erro:src/api.js"]);
});

test("LES-06 ids: cuid() e uuid() no schema; UUID v4 do banco é só aviso", () => {
  const raiz = projeto({
    "prisma/schema.prisma": "model A {\n id String @id @default(cuid())\n}\nmodel B {\n id String @id @default(uuid())\n}\nmodel C {\n id String @id\n}\n",
    "migrations/001.sql": "create table t (id uuid primary key default gen_random_uuid());\n",
  });
  assert.deepEqual(regras(raiz), ["LES-06:aviso:migrations/001.sql", "LES-06:erro:prisma/schema.prisma", "LES-06:erro:prisma/schema.prisma"]);
});

test("LES-07 segredos: chave real é erro; variável de ambiente, exemplo e teste passam", () => {
  const raiz = projeto({
    "src/ruim.js": 'const senha = "Zx9fQw3LmP0aVb7TnK2r";\nconst t = "ghp_' + "a".repeat(36) + '";\n',
    "src/bom.js": 'const senha = process.env.SENHA;\nconst x = { token: "meu-token-de-teste-12345678" };\n',
    "src/a.test.js": 'const senha = "Zx9fQw3LmP0aVb7TnK2r";\n',
  });
  assert.deepEqual(regras(raiz), ["LES-07:erro:src/ruim.js", "LES-07:erro:src/ruim.js"]);
});

test("LES-08 fila: dependência só com ADR que cite o pacote", () => {
  const sem = projeto({ "package.json": JSON.stringify({ dependencies: { bullmq: "^5" } }) });
  assert.deepEqual(regras(sem), ["LES-08:erro:package.json"]);
  const com = projeto({ "package.json": JSON.stringify({ dependencies: { bullmq: "^5" } }), "docs/decisoes/0002-fila.md": "Adotamos o bullmq porque o envio passa de 30 s." });
  assert.deepEqual(regras(com), []);
});

test("LES-09 governança: falta AGENTS.md/CLAUDE.md e tokens.css quando há telas", () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "les-"));
  fs.mkdirSync(path.join(raiz, "src"));
  fs.writeFileSync(path.join(raiz, "src", "T.jsx"), "export const T = () => null;\n");
  assert.deepEqual(regras(raiz).sort(), ["LES-09:aviso:docs/decisoes", "LES-09:erro:AGENTS.md", "LES-09:erro:CLAUDE.md", "LES-10:erro:tokens.css"]);
});

test("base: erro antigo passa, erro novo no mesmo arquivo falha, e a base não cresce", () => {
  const raiz = projeto({ "src/tokens.css": ":root{}", "src/t.css": "a { color: #111111; }\n" });
  assert.equal(gravarBase(raiz, conferirProjeto(raiz)).ok, true);
  assert.deepEqual(novosErros(conferirProjeto(raiz), lerBase(raiz)), []);
  fs.appendFileSync(path.join(raiz, "src/t.css"), "b { color: #222222; }\n");
  assert.equal(novosErros(conferirProjeto(raiz), lerBase(raiz)).length, 1);
  assert.equal(gravarBase(raiz, conferirProjeto(raiz)).ok, false, "registrar mais erro na base é recusado");
  assert.equal(gravarBase(raiz, conferirProjeto(raiz), { permitirAumento: true }).ok, true);
});

test("CLI: código de saída 1 com erro novo e 0 sem; modo --arquivos olha só os arquivos dados", () => {
  const raiz = projeto({ "src/tokens.css": ":root{}", "src/t.css": "a { color: #111111; }\n", "src/ok.css": "a { color: var(--fg); }\n" });
  assert.equal(spawnSync("node", [CLI, "--raiz", raiz], { encoding: "utf8" }).status, 1);
  assert.equal(spawnSync("node", [CLI, "--raiz", raiz, "--arquivos", "src/ok.css"], { encoding: "utf8" }).status, 0);
  assert.equal(spawnSync("node", [CLI, "--raiz", raiz, "--arquivos", "src/t.css"], { encoding: "utf8" }).status, 1);
  assert.match(execFileSync("node", [CLI, "--raiz", raiz, "--atualizar-base"], { encoding: "utf8" }), /base gravada/);
  assert.equal(spawnSync("node", [CLI, "--raiz", raiz], { encoding: "utf8" }).status, 0);
});
