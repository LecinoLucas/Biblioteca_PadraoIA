#!/usr/bin/env node
// Instala o LES v3 em um projeto: node les/instalar.mjs <pasta-do-projeto>
// Não sobrescreve nada que já exista. No fim grava a base do que já existe no projeto.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { conferirProjeto } from "./les-check.mjs";
import { gravarBase } from "./nucleo.mjs";

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const RAIZ_LES = path.join(AQUI, "..");

/** Instala o LES em `destino` sem sobrescrever nada. Devolve { criados, pulados, base }. */
export function instalarLes(destino, { tipo = null, api = null } = {}) {
  const criados = [];
  const pulados = [];
  const copiar = (origem, rel) => {
    const alvo = path.join(destino, rel);
    if (fs.existsSync(alvo)) return pulados.push(rel);
    fs.mkdirSync(path.dirname(alvo), { recursive: true });
    fs.copyFileSync(origem, alvo);
    criados.push(rel);
  };
  const escrever = (rel, texto) => {
    const alvo = path.join(destino, rel);
    if (fs.existsSync(alvo)) return pulados.push(rel);
    fs.mkdirSync(path.dirname(alvo), { recursive: true });
    fs.writeFileSync(alvo, texto);
    criados.push(rel);
  };

  for (const f of ["les-check.mjs", "nucleo.mjs", "gancho-claude.mjs"]) copiar(path.join(AQUI, f), `les/${f}`);
  for (const f of fs.readdirSync(path.join(AQUI, "regras"))) copiar(path.join(AQUI, "regras", f), `les/regras/${f}`);
  copiar(path.join(RAIZ_LES, "modelos", "ci-les.yml"), ".github/workflows/les.yml");
  copiar(path.join(RAIZ_LES, "modelos", "config.json"), ".les/config.json");
  copiar(path.join(RAIZ_LES, "modelos", "AGENTS-projeto.md"), "AGENTS.md");
  copiar(path.join(RAIZ_LES, "modelos", "agentes", "guardiao-de-stack.md"), ".claude/agents/guardiao-de-stack.md");
  copiar(path.join(RAIZ_LES, "modelos", "agentes", "especialista-de-negocio.md"), ".claude/agents/especialista-de-negocio.md");
  copiar(path.join(RAIZ_LES, "modelos", "NEGOCIO-projeto.md"), "docs/NEGOCIO.md");
  copiar(path.join(RAIZ_LES, "docs", "CONTRATO_API.md"), "docs/CONTRATO_API.md");
  copiar(path.join(RAIZ_LES, "docs", "TOKENS.md"), "docs/TOKENS.md");
  escrever("CLAUDE.md", "@AGENTS.md\n");
  if (tipo) escrever(".les/projeto.json", `${JSON.stringify(api ? { tipo, api } : { tipo }, null, 2)}\n`);
  fs.mkdirSync(path.join(destino, "docs", "decisoes"), { recursive: true });

  // gancho do Claude Code: só cria se ainda não há .claude/settings.json (senão, o chamador avisa para juntar)
  const settings = path.join(destino, ".claude", "settings.json");
  if (!fs.existsSync(settings)) copiar(path.join(RAIZ_LES, "modelos", "claude-settings.json"), ".claude/settings.json");
  else pulados.push(".claude/settings.json (junte o gancho de modelos/claude-settings.json)");

  const base = gravarBase(destino, conferirProjeto(destino), { permitirAumento: true });
  return { criados, pulados, base };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2);
  const iTipo = args.indexOf("--tipo");
  const tipo = iTipo >= 0 ? args.splice(iTipo, 2)[1] : null;
  const iApi = args.indexOf("--api");
  const api = iApi >= 0 ? args.splice(iApi, 2)[1] : null;
  const destino = path.resolve(args[0] || process.cwd());
  if (!fs.existsSync(destino)) { console.error(`Pasta não existe: ${destino}`); process.exit(1); }
  const r = instalarLes(destino, { tipo, api });
  console.log(`LES v3 instalado em ${destino}\n  criados: ${r.criados.length}${r.criados.length ? `\n    ${r.criados.join("\n    ")}` : ""}\n  já existiam (mantidos): ${r.pulados.length}`);
  console.log(`  base gravada: ${r.base.total} arquivo(s) com pendência antiga (não podem crescer).`);
  if (!tipo) console.log('Falta declarar o tipo do projeto: crie .les/projeto.json com { "tipo": "sistema" | "site-estatico" | "biblioteca" }.');
  console.log("Próximo passo: preencha o AGENTS.md do projeto e rode `node les/les-check.mjs`.");
}
