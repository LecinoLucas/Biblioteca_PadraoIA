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
  const base = { "AGENTS.md": "# LES v3\n<negocio></negocio><regras_inviolaveis></regras_inviolaveis><fluxo></fluxo><comandos></comandos><pronto_quando></pronto_quando>\n", "docs/NEGOCIO.md": "x", "CLAUDE.md": "@AGENTS.md\n", "docs/decisoes/0001.md": "x", ".les/projeto.json": '{"tipo":"biblioteca"}' };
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
  assert.deepEqual(regras(raiz), ["LES-02:erro:src/modules/a/a.service.js", "LES-03:erro:src/modules/a/a.routes.js", "LES-19:erro:src/modules/a"]);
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
    "src/config.js": 'export const senha = process.env.SENHA;\nconst x = { token: "meu-token-de-teste-12345678" };\n',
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
  assert.deepEqual(regras(raiz).sort(), ["LES-09:aviso:docs/decisoes", "LES-09:erro:AGENTS.md", "LES-09:erro:CLAUDE.md", "LES-10:erro:tokens.css", "LES-11:aviso:.les/projeto.json"]);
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

test("LES-11 forma: \"sistema\" precisa de API e site separados; página solta não é sistema", () => {
  const so = projeto({ ".les/projeto.json": '{"tipo":"sistema","api":"node"}', "index.html": "<html></html>", "src/tokens.css": ":root{}" });
  assert.deepEqual(regras(so), ["LES-11:erro:(raiz)", "LES-11:erro:(raiz)", "LES-11:erro:index.html"]);
  const certo = projeto({
    ".les/projeto.json": '{"tipo":"sistema","api":"node"}',
    "loja-api/src/modules/a/index.js": "export {};\n",
    "loja-web/src/tokens.css": ":root{}\n", "loja-web/playwright.config.js": "export default {};\n",
    "loja-web/src/App.jsx": "export const A = () => null;\n",
    "loja-web/package.json": '{"devDependencies":{"vite-plugin-pwa":"^0.21.0"}}',
    "loja-web/playwright.config.js": "export default {};\n",
  });
  assert.deepEqual(regras(certo), []);
  const semModulos = projeto({ ".les/projeto.json": '{"tipo":"sistema","api":"node"}', "loja-api/src/app.js": "export {};\n", "loja-web/src/tokens.css": ":root{}\n", "loja-web/playwright.config.js": "export default {};\n", "loja-web/package.json": '{"devDependencies":{"vite-plugin-pwa":"1"}}' });
  assert.deepEqual(regras(semModulos), ["LES-11:erro:loja-api"]);
  const semPwa = projeto({ ".les/projeto.json": '{"tipo":"sistema","api":"node"}', "loja-api/src/modules/a/index.js": "export {};\n", "loja-web/src/tokens.css": ":root{}\n", "loja-web/playwright.config.js": "export default {};\n", "loja-web/package.json": "{}" });
  assert.deepEqual(regras(semPwa), ["LES-13:erro:loja-web"], "sistema sem PWA é erro");
});

test("LES-11 tipo: desconhecido é erro; site estático exige ADR de exceção", () => {
  assert.deepEqual(regras(projeto({ ".les/projeto.json": '{"tipo":"pagina"}' })), ["LES-11:erro:.les/projeto.json"]);
  assert.deepEqual(regras(projeto({ ".les/projeto.json": '{"tipo":"site-estatico"}' })), ["LES-11:erro:docs/decisoes"]);
  assert.deepEqual(regras(projeto({ ".les/projeto.json": '{"tipo":"site-estatico"}', "docs/decisoes/0002-site-estatico.md": "sem back-end porque..." })), []);
});

test("LES-12 kit: tela com <button>/<input> cru ou style={{}} falha; dentro do kit pode", () => {
  const raiz = projeto({
    "src/tokens.css": ":root{}\n",
    "src/ui/Botao.jsx": "export const Botao = (p) => <button {...p} />;\n",
    "src/Tela.jsx": "export const T = () => (\n  <div style={{ margin: 4 }}>\n    <button>ok</button>\n  </div>\n);\n",
  });
  assert.deepEqual(regras(raiz), ["LES-12:erro:src/Tela.jsx", "LES-12:erro:src/Tela.jsx"]);
});

test("Python: camadas, erro, id e fila são conferidos também", () => {
  const raiz = projeto({
    ".les/projeto.json": '{"tipo":"sistema","api":"python"}',
    "loja-api/app/modules/a/service.py": "from app.modules.b.repository import R\nfrom app.modules.b import X\nfrom app.modules.shared.util import u\n",
    "loja-api/app/modules/a/routes.py": "from .repository import R\n",
    "loja-api/app/main.py": 'from fastapi.responses import JSONResponse\nJSONResponse(status_code=404, content={"error": "x"})\nJSONResponse(status_code=422, content={"success": False, "message": "ok"})\n',
    "loja-api/app/modules/a/models.py": "id = Column(UUID, primary_key=True, default=uuid4)\n",
    "loja-api/requirements.txt": "fastapi\ncelery==5.4\n",
    "loja-web/src/tokens.css": ":root{}\n", "loja-web/playwright.config.js": "export default {};\n",
    "loja-web/package.json": '{"devDependencies":{"vite-plugin-pwa":"1"}}',
  });
  assert.deepEqual(regras(raiz), ["LES-02:erro:loja-api/app/modules/a/service.py", "LES-03:erro:loja-api/app/modules/a/routes.py", "LES-05:erro:loja-api/app/main.py", "LES-06:erro:loja-api/app/modules/a/models.py", "LES-08:erro:loja-api/requirements.txt", "LES-19:erro:loja-api/app/modules/a"]);
});

test("LES-11 api: sistema sem a linguagem da API declarada gera aviso", () => {
  const raiz = projeto({ ".les/projeto.json": '{"tipo":"sistema"}', "loja-api/src/modules/a/index.js": "export {};\n", "loja-web/src/tokens.css": ":root{}\n", "loja-web/playwright.config.js": "export default {};\n", "loja-web/package.json": '{"devDependencies":{"vite-plugin-pwa":"1"}}' });
  assert.deepEqual(regras(raiz), ["LES-11:aviso:.les/projeto.json"]);
});

test("novo.mjs: sistema Node e sistema Python já nascem passando no LES (sem instalar dependências)", async () => {
  const { criarSistema } = await import("./novo.mjs");
  for (const api of ["node", "python"]) {
    const pai = fs.mkdtempSync(path.join(os.tmpdir(), "les-novo-"));
    const { destino } = criarSistema(`loja-${api}`, pai, { api });
    assert.equal(spawnSync("node", [path.join(destino, "les", "les-check.mjs"), "--raiz", destino], { encoding: "utf8" }).status, 0, `${api}: o sistema novo precisa passar no LES`);
    assert.ok(fs.existsSync(path.join(destino, `loja-${api}-api`)) && fs.existsSync(path.join(destino, `loja-${api}-web`, "src", "ui", "index.js")));
    // estragar de propósito: página solta no lugar do site não passa
    fs.rmSync(path.join(destino, `loja-${api}-web`), { recursive: true });
    assert.equal(spawnSync("node", [path.join(destino, "les", "les-check.mjs"), "--raiz", destino], { encoding: "utf8" }).status, 1);
  }
  assert.throws(() => criarSistema("Nome Ruim", os.tmpdir()), /Nome inválido/);
  assert.throws(() => criarSistema("ok", os.tmpdir(), { api: "java" }), /desconhecida/);
});

test("LES-14 erro engolido: catch vazio e .catch(() => {}) falham; com motivo, log ou relançar passam", () => {
  const raiz = projeto({
    "src/a.js": 'try { x(); } catch {}\nfoo().catch(() => {});\ntry { y(); } catch (e) { /* sem armazenamento: vale só nesta visita */ }\ntry { z(); } catch (e) { log(e); }\n',
    "src/b.py": "try:\n    x()\nexcept Exception:\n    pass\ntry:\n    y()\nexcept:\n    z()\n",
  });
  assert.deepEqual(regras(raiz), ["LES-14:erro:src/a.js", "LES-14:erro:src/a.js", "LES-14:erro:src/b.py", "LES-14:erro:src/b.py"]);
});

test("LES-15 configuração: process.env/os.environ só em config; LES-21: console.log/print fora do log", () => {
  const raiz = projeto({
    "src/svc.js": "const p = process.env.PORTA;\nconsole.log('oi');\n",
    "src/config.js": "export const config = { porta: process.env.PORTA };\n",
    "src/server.js": "console.log('subiu');\n",
    "app/svc.py": "import os\nx = os.environ['A']\nprint(x)\n",
    "app/config.py": "import os\nA = os.environ['A']\n",
  });
  assert.deepEqual(regras(raiz), ["LES-15:erro:app/svc.py", "LES-15:erro:src/svc.js", "LES-21:erro:app/svc.py", "LES-21:erro:src/svc.js"]);
});

test("LES-16 validação, LES-17 paginação, LES-18 SQL: rota sem validar, findMany sem take, SQL por texto", () => {
  const raiz = projeto({
    "src/m/x.routes.js": "router.post('/', (req, res) => { const { nome } = req.body; });\n",
    "src/m/y.routes.js": "const r = schema.safeParse(req.body);\n",
    "src/repo.js": "const a = await prisma.item.findMany({ where });\nconst b = await prisma.item.findMany({ where, take: 10 });\nawait db.query(`select * from t where n = '${nome}'`);\nawait db.query('select * from t where n = $1', [nome]);\n",
  });
  assert.deepEqual(regras(raiz), ["LES-16:erro:src/m/x.routes.js", "LES-17:aviso:src/repo.js", "LES-18:erro:src/repo.js"]);
});

test("LES-19 módulo sem teste e LES-20 função gigante", () => {
  const raiz = projeto({
    "src/modules/pedidos/pedidos.service.js": "export const a = 1;\n",
    "src/modules/itens/itens.service.js": "export const a = 1;\n",
    "src/app.test.js": "fetch('/api/itens');\n",
    "src/grande.js": `export function enorme() {\n${"  x();\n".repeat(90)}}\n`,
  });
  assert.deepEqual(regras(raiz), ["LES-19:erro:src/modules/pedidos", "LES-20:aviso:src/grande.js"]);
});

test("dica: a mensagem de erro mostra por quê, errado, certo, onde copiar e como conferir", () => {
  const raiz = projeto({ "src/tokens.css": ":root{}", "src/t.css": "a { color: #111111; }\n" });
  const r = spawnSync("node", [CLI, "--raiz", raiz], { encoding: "utf8" });
  for (const parte of ["Por quê:", "Errado:", "Certo:", "Copie o jeito de:", "Conferir:"]) assert.ok(r.stderr.includes(parte), parte);
});

test("LES-22 a 25 testes: espera fixa, .only, skip mudo, teste sem verificação e locator CSS", () => {
  const raiz = projeto({
    "src/a.test.js": [
      "import test from 'node:test';",
      "import assert from 'node:assert/strict';",
      "test('confere', () => { assert.equal(1, 1); });",
      "test('nao confere nada', async () => {",
      "  await servico.criar({ nome: 'a' });",
      "});",
      "test.only('foco', () => { assert.ok(1); });",
      "test.skip('pulado', () => {});",
      "test.skip('pulado', () => {}); // motivo: depende do serviço X, volta quando subir",
      "await new Promise((r) => setTimeout(r, 500));",
      "",
    ].join("\n"),
    "e2e/x.spec.js": "import { test } from '@playwright/test';\ntest('a', async ({ page }) => {\n  await page.waitForTimeout(300);\n  await page.locator('.btn').click();\n  await expect(page.getByRole('button')).toBeVisible();\n});\n",
    "tests/test_a.py": "def test_ok():\n    assert 1 == 1\n\n\ndef test_nada():\n    x = 1\n\n\n@pytest.mark.skip\ndef test_pulado():\n    assert True\n\n\nimport time\ndef test_espera():\n    time.sleep(1)\n    assert True\n",
  });
  const r = regras(raiz);
  for (const esperado of ["LES-22:erro:src/a.test.js", "LES-22:erro:e2e/x.spec.js", "LES-22:erro:tests/test_a.py", "LES-23:erro:src/a.test.js", "LES-23:aviso:src/a.test.js", "LES-23:aviso:tests/test_a.py", "LES-24:erro:src/a.test.js", "LES-24:erro:tests/test_a.py", "LES-25:aviso:e2e/x.spec.js"]) assert.ok(r.includes(esperado), `faltou ${esperado} em ${r.join(", ")}`);
  assert.equal(r.filter((x) => x === "LES-24:erro:src/a.test.js").length, 3, "o teste sem assert e os dois skip com corpo vazio");
  assert.equal(r.filter((x) => x === "LES-23:aviso:src/a.test.js").length, 1, "skip com motivo escrito não gera aviso");
});

test("LES-26: sistema sem teste de ponta a ponta no site é erro", () => {
  const raiz = projeto({ ".les/projeto.json": '{"tipo":"sistema","api":"node"}', "loja-api/src/modules/a/index.js": "export {};\n", "loja-web/src/tokens.css": ":root{}\n", "loja-web/package.json": '{"devDependencies":{"vite-plugin-pwa":"1"}}' });
  assert.deepEqual(regras(raiz), ["LES-26:erro:loja-web"]);
});

test("LES-27 stack: framework, ORM, estilo e banco fora da referência exigem ADR que cite o pacote", () => {
  const ruim = projeto({ "package.json": JSON.stringify({ dependencies: { fastify: "^5", express: "^4", knex: "^3" }, devDependencies: { "styled-components": "^6" } }), "requirements.txt": "fastapi\nflask==3.0\n" });
  assert.deepEqual(regras(ruim), ["LES-27:erro:package.json", "LES-27:erro:package.json", "LES-27:erro:package.json", "LES-27:erro:requirements.txt"]);
  const comAdr = projeto({ "package.json": JSON.stringify({ dependencies: { express: "^4" } }), "docs/decisoes/0002-express.md": "Exceção: o painel usa express (uso só do dono)." });
  assert.deepEqual(regras(comAdr), []);
  const semTipo = projeto({ "package.json": JSON.stringify({ dependencies: { express: "^4" } }) });
  fs.rmSync(path.join(semTipo, ".les", "projeto.json"));
  assert.ok(!regras(semTipo).some((x) => x.startsWith("LES-27")), "sem tipo declarado a regra não se aplica");
});

test("LES-28: AGENTS.md longo, sem seções ou sem docs/NEGOCIO.md falha", () => {
  const longo = "# x\n<negocio></negocio><regras_inviolaveis></regras_inviolaveis><fluxo></fluxo><comandos></comandos><pronto_quando></pronto_quando>\n" + "linha\n".repeat(210);
  assert.deepEqual(regras(projeto({ "AGENTS.md": longo })).filter((r) => r.startsWith("LES-28")), ["LES-28:erro:AGENTS.md"]);
  assert.deepEqual(regras(projeto({ "AGENTS.md": "# curto\n" })).filter((r) => r.startsWith("LES-28")), ["LES-28:erro:AGENTS.md"]);
});

test("LES-13 PWA: manifest sozinho (sem service worker) é erro; com service worker passa", () => {
  const base = { ".les/projeto.json": '{"tipo":"sistema","api":"node"}', "loja-api/src/modules/a/index.js": "export {};\n", "loja-web/src/tokens.css": ":root{}\n", "loja-web/playwright.config.js": "export default {};\n", "loja-web/package.json": "{}" };
  const soManifest = regras(projeto({ ...base, "loja-web/public/manifest.webmanifest": "{}" })).filter((r) => r.startsWith("LES-13"));
  assert.deepEqual(soManifest, ["LES-13:erro:loja-web"]);
  const comSw = regras(projeto({ ...base, "loja-web/public/manifest.webmanifest": "{}", "loja-web/public/sw.js": "//\n" })).filter((r) => r.startsWith("LES-13"));
  assert.deepEqual(comSw, []);
});

test("LES-12 lê o arquivo inteiro: <button em uma linha e atributos na seguinte também falha", () => {
  const raiz = projeto({ "src/tokens.css": ":root{}\n", "src/ui/B.jsx": "export const B = () => <div />;\n", "src/Tela.jsx": "export const T = () => (\n  <button\n    onClick={f}\n  >ok</button>\n);\n" });
  assert.deepEqual(regras(raiz), ["LES-12:erro:src/Tela.jsx"]);
});

test("LES-28 telas: cor da paleta, text-[Npx] e espaço em px solto falham; token e les-ok passam", () => {
  const raiz = projeto({
    "src/tokens.css": ":root{}\n",
    "src/Tela.jsx": 'export const T = () => <p className="bg-rose-500/10 text-[10px] px-[13px] text-fg bg-surface">x</p>;\n',
    "src/Ok.jsx": 'export const O = () => <p className="text-rose-300">x</p>; // les-ok exemplo\n',
  });
  assert.deepEqual(regras(raiz), ["LES-28:erro:src/Tela.jsx", "LES-28:erro:src/Tela.jsx", "LES-28:erro:src/Tela.jsx"]);
});

test("LES-29 dicas: IconButton sem label e campo fora do Field sem rótulo falham; Field, aria-label e id passam", () => {
  const raiz = projeto({
    "src/tokens.css": ":root{}\n",
    "src/ui/B.jsx": "export const B = () => <div />;\n",
    "src/Ruim.jsx": 'export const R = () => (\n  <div>\n    <IconButton icon={X} onClick={() => f(1)} />\n    <Input\n      value={a}\n      onChange={(e) => set(e.target.value)}\n    />\n  </div>\n);\n',
    "src/Bom.jsx": 'export const G = () => (\n  <div>\n    <IconButton label="Excluir" icon={X} />\n    <Field label="Nome" hint="x"><Input value={a} /></Field>\n    <Input aria-label="Buscar" />\n    <Select id="s" />\n  </div>\n);\n',
  });
  assert.deepEqual(regras(raiz), ["LES-29:erro:src/Ruim.jsx", "LES-29:erro:src/Ruim.jsx"]);
});

test("instalar-tour copia o kit, cria o ADR e não sobrescreve", async () => {
  const { instalarTour } = await import("./instalar-tour.mjs");
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "tour-"));
  const a = instalarTour(raiz, { adr: "docs/decisoes/0007-tour-guiado.md" });
  for (const rel of ["public/vendor/driver.js/driver.js.iife.js", "public/vendor/driver.js/LICENSE", "public/tour/tour.css", "src/tour/tour.js", "src/tour/tour.passos.js", "src/tour/BotaoTour.jsx", "docs/decisoes/0007-tour-guiado.md"]) assert.ok(a.criados.includes(rel), `faltou ${rel}`);
  assert.match(fs.readFileSync(path.join(raiz, "docs/decisoes/0007-tour-guiado.md"), "utf8"), /^# 0007\./);
  fs.writeFileSync(path.join(raiz, "src/tour/tour.js"), "// meu\n");
  const b = instalarTour(raiz, { adr: "docs/decisoes/0007-tour-guiado.md" });
  assert.equal(b.criados.length, 0);
  assert.equal(fs.readFileSync(path.join(raiz, "src/tour/tour.js"), "utf8"), "// meu\n");
  const s = instalarTour(fs.mkdtempSync(path.join(os.tmpdir(), "tour-")), { modulo: "public", react: false });
  assert.ok(s.criados.includes("public/tour.js") && !s.criados.some((r) => r.endsWith("BotaoTour.jsx")));
});

test("instalar-tour põe public/vendor no ignorar do LES, mesmo com o config na pasta de cima", async () => {
  const { instalarTour } = await import("./instalar-tour.mjs");
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "tour-"));
  fs.mkdirSync(path.join(raiz, ".les"));
  fs.writeFileSync(path.join(raiz, ".les", "config.json"), '{"ignorar":[]}');
  fs.mkdirSync(path.join(raiz, "frontend"));
  instalarTour(path.join(raiz, "frontend"));
  assert.deepEqual(JSON.parse(fs.readFileSync(path.join(raiz, ".les", "config.json"), "utf8")).ignorar, ["frontend/public/vendor"]);
  instalarTour(path.join(raiz, "frontend"));
  assert.equal(JSON.parse(fs.readFileSync(path.join(raiz, ".les", "config.json"), "utf8")).ignorar.length, 1);
});

test("instalar-tour --bundler põe tudo dentro do módulo (para o Vite empacotar)", async () => {
  const { instalarTour } = await import("./instalar-tour.mjs");
  const r = instalarTour(fs.mkdtempSync(path.join(os.tmpdir(), "tour-")), { bundler: true });
  assert.ok(r.criados.includes("src/tour/vendor/driver.js.iife.js") && r.criados.includes("src/tour/tour.css"));
  assert.ok(!r.criados.some((f) => f.startsWith("public/")));
});
