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
const destino = path.resolve(process.argv[2] || process.cwd());
if (!fs.existsSync(destino)) { console.error(`Pasta não existe: ${destino}`); process.exit(1); }

const criados = [];
const pulados = [];
function copiar(origem, rel) {
  const alvo = path.join(destino, rel);
  if (fs.existsSync(alvo)) return pulados.push(rel);
  fs.mkdirSync(path.dirname(alvo), { recursive: true });
  fs.copyFileSync(origem, alvo);
  criados.push(rel);
}

for (const f of ["les-check.mjs", "nucleo.mjs", "gancho-claude.mjs"]) copiar(path.join(AQUI, f), `les/${f}`);
for (const f of fs.readdirSync(path.join(AQUI, "regras"))) copiar(path.join(AQUI, "regras", f), `les/regras/${f}`);
copiar(path.join(RAIZ_LES, "modelos", "ci-les.yml"), ".github/workflows/les.yml");
copiar(path.join(RAIZ_LES, "modelos", "config.json"), ".les/config.json");
copiar(path.join(RAIZ_LES, "modelos", "AGENTS-projeto.md"), "AGENTS.md");
copiar(path.join(RAIZ_LES, "docs", "CONTRATO_API.md"), "docs/CONTRATO_API.md");
copiar(path.join(RAIZ_LES, "docs", "TOKENS.md"), "docs/TOKENS.md");
if (!fs.existsSync(path.join(destino, "CLAUDE.md"))) { fs.writeFileSync(path.join(destino, "CLAUDE.md"), "@AGENTS.md\n"); criados.push("CLAUDE.md"); } else pulados.push("CLAUDE.md");
fs.mkdirSync(path.join(destino, "docs", "decisoes"), { recursive: true });

// gancho do Claude Code: só cria se ainda não há .claude/settings.json (senão, mostra o que juntar)
const settings = path.join(destino, ".claude", "settings.json");
if (!fs.existsSync(settings)) copiar(path.join(RAIZ_LES, "modelos", "claude-settings.json"), ".claude/settings.json");
else console.log("Atenção: já existe .claude/settings.json. Junte o gancho de modelos/claude-settings.json manualmente.");

const resultado = gravarBase(destino, conferirProjeto(destino), { permitirAumento: true });
console.log(`LES v3 instalado em ${destino}\n  criados: ${criados.length}${criados.length ? `\n    ${criados.join("\n    ")}` : ""}\n  já existiam (mantidos): ${pulados.length}`);
console.log(`  base gravada: ${resultado.total} arquivo(s) com pendência antiga (não podem crescer).`);
console.log("Próximo passo: preencha o AGENTS.md do projeto e rode `node les/les-check.mjs`.");
