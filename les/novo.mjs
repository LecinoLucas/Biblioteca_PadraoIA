#!/usr/bin/env node
// Cria um projeto NOVO já na forma certa: node les/novo.mjs sistema <nome> [pasta-pai] [--api node|python]
// "sistema" = <nome>-api (Node, módulos rota → serviço → repositório, erro no contrato) + <nome>-web (React, tokens e kit de componentes),
// com testes, CI, AGENTS.md, gancho do Claude Code e verificador. Nasce passando no LES: a IA parte do certo e não escolhe arquitetura sozinha.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { conferirProjeto } from "./les-check.mjs";
import { instalarLes } from "./instalar.mjs";

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const MODELO = path.join(AQUI, "..", "modelos", "sistema");

export function criarSistema(nome, pai, { api = "node" } = {}) {
  if (!["node", "python"].includes(api)) throw new Error(`Linguagem da API desconhecida: ${api} (use node ou python)`);
  if (!/^[a-z][a-z0-9-]{1,40}$/.test(nome)) throw new Error('Nome inválido: use letras minúsculas, números e hífen (ex.: "loja-teste").');
  const destino = path.join(pai, nome);
  if (fs.existsSync(destino) && fs.readdirSync(destino).length) throw new Error(`A pasta ${destino} já existe e não está vazia.`);
  const copiar = (origem, alvo) => {
    for (const e of fs.readdirSync(origem, { withFileTypes: true })) {
      const o = path.join(origem, e.name);
      const a = path.join(alvo, e.name.replaceAll("__nome__", nome));
      if (e.isDirectory()) { fs.mkdirSync(a, { recursive: true }); copiar(o, a); }
      else if (/\.(png|ico|jpg|webp)$/.test(e.name)) fs.copyFileSync(o, a);
      else fs.writeFileSync(a, fs.readFileSync(o, "utf8").replaceAll("{{nome}}", nome));
    }
  };
  fs.mkdirSync(destino, { recursive: true });
  copiar(MODELO, destino); // site + docs + CI
  const apiDestino = path.join(destino, `${nome}-api`);
  fs.mkdirSync(apiDestino, { recursive: true });
  copiar(path.join(AQUI, "..", "modelos", `api-${api}`), apiDestino);
  const lerParte = (nomeArq) => fs.readFileSync(path.join(AQUI, "..", "modelos", `api-${api}`, nomeArq), "utf8").replaceAll("{{nome}}", nome);
  for (const f of ["_ci.yml", "_e2e-servidor.txt", "_ci-web-antes.yml"]) fs.rmSync(path.join(apiDestino, f));
  const ciApi = lerParte("_ci.yml").trimEnd();
  const configPw = path.join(destino, `${nome}-web`, "playwright.config.js");
  fs.writeFileSync(configPw, fs.readFileSync(configPw, "utf8").replace("__SERVIDOR_API__", lerParte("_e2e-servidor.txt").trim()));
  const ciArquivo = path.join(destino, ".github", "workflows", "ci.yml");
  fs.writeFileSync(ciArquivo, fs.readFileSync(ciArquivo, "utf8").replace("{{ci_api}}", ciApi).replace("{{ci_web_antes}}", lerParte("_ci-web-antes.yml").trimEnd()));
  const resultado = instalarLes(destino, { tipo: "sistema", api });
  // o sistema novo precisa nascer LIMPO: sem nenhum erro e sem base de pendências (a base é só para código antigo)
  fs.writeFileSync(path.join(destino, ".les", "base.json"), "{}\n");
  const sujo = conferirProjeto(destino).filter((v) => v.nivel === "erro");
  if (sujo.length) throw new Error(`O modelo do LES está com erro (bug do LES): ${sujo.slice(0, 3).map((v) => `${v.regra} ${v.arquivo}:${v.linha}`).join("; ")}`);
  return { destino, ...resultado };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2);
  const iApi = args.indexOf("--api");
  const api = iApi >= 0 ? args.splice(iApi, 2)[1] : "node";
  const [tipo, nome, pai = process.cwd()] = args;
  if (tipo !== "sistema" || !nome) { console.error("Uso: node les/novo.mjs sistema <nome> [pasta-pai] [--api node|python]"); process.exit(1); }
  try {
    const r = criarSistema(nome, path.resolve(pai), { api });
    console.log(`Sistema "${nome}" criado em ${r.destino}\n  ${nome}-api  (${api}, módulos, contrato de erro, testes)\n  ${nome}-web  (React, tokens, kit de componentes)\nPróximos passos:\n  cd ${r.destino}/${nome}-api && npm install && npm test\n  cd ${r.destino}/${nome}-web && npm install && npm run build\n  node les/les-check.mjs`);
  } catch (e) { console.error(e.message); process.exit(1); }
}
