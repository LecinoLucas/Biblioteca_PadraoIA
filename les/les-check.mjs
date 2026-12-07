#!/usr/bin/env node
// LES v3: confere se o código segue o padrão. Falha (código 1) só com erro NOVO; o que já existia fica na base e não pode crescer.
//   node les/les-check.mjs                 confere o projeto inteiro
//   node les/les-check.mjs --arquivos a.js,b.css   só esses arquivos (usado pelo gancho do Claude Code)
//   node les/les-check.mjs --atualizar-base        grava o que existe hoje como base (nunca aumenta, a menos que use --permitir-aumento)
import path from "node:path";
import { gravarBase, lerBase, lerConfig, listarArquivos, novosErros } from "./nucleo.mjs";
import * as tamanho from "./regras/tamanho.mjs";
import * as camadas from "./regras/camadas.mjs";
import * as cores from "./regras/cores.mjs";
import * as erros from "./regras/erros.mjs";
import * as ids from "./regras/ids.mjs";
import * as segredos from "./regras/segredos.mjs";
import * as filas from "./regras/filas.mjs";
import * as governanca from "./regras/governanca.mjs";
import * as forma from "./regras/forma.mjs";
import * as telas from "./regras/telas.mjs";
import * as codigo from "./regras/codigo.mjs";
import * as testes from "./regras/testes.mjs";
import * as stack from "./regras/stack.mjs";

export const REGRAS = [tamanho, camadas, cores, erros, ids, segredos, filas, governanca, forma, telas, codigo, testes, stack];
const GLOBAIS = new Set([filas, governanca, stack]); // forma tem parte por arquivo (kit) e parte global: roda sempre // só fazem sentido no projeto inteiro

export function conferirProjeto(raiz, { arquivos: somente = null } = {}) {
  const config = lerConfig(raiz);
  const arquivos = listarArquivos(raiz, config, somente);
  const violacoes = [];
  for (const regra of REGRAS) {
    if (somente && GLOBAIS.has(regra)) continue;
    violacoes.push(...regra.conferir({ arquivos, raiz, config, rapido: Boolean(somente) }));
  }
  return violacoes;
}

function main() {
  const args = process.argv.slice(2);
  const valor = (nome) => { const i = args.indexOf(nome); return i >= 0 ? args[i + 1] : null; };
  const raiz = path.resolve(valor("--raiz") || process.cwd());
  const somente = valor("--arquivos")?.split(",").filter(Boolean) ?? null;
  const violacoes = conferirProjeto(raiz, { arquivos: somente });

  if (args.includes("--atualizar-base")) {
    const r = gravarBase(raiz, violacoes, { permitirAumento: args.includes("--permitir-aumento") });
    if (!r.ok) {
      console.error(`LES: a base não pode crescer. Corrija em vez de registrar: ${r.cresceu.join(", ")}`);
      process.exit(1);
    }
    console.log(`LES: base gravada (${r.total} arquivo(s) com pendência antiga) em .les/base.json.`);
    return;
  }

  const novos = novosErros(violacoes, lerBase(raiz));
  const avisos = violacoes.filter((v) => v.nivel === "aviso");
  if (!somente) for (const v of avisos.slice(0, 15)) console.log(`aviso  ${v.regra}  ${v.arquivo}:${v.linha}  ${v.mensagem}`);
  if (!somente && avisos.length > 15) console.log(`... e mais ${avisos.length - 15} aviso(s).`);
  const vistos = new Set();
  for (const v of novos) {
    console.error(`ERRO   ${v.regra}  ${v.arquivo}:${v.linha}  ${v.mensagem}`);
    if (!vistos.has(v.regra)) { console.error(`       como corrigir: ${v.como}`); vistos.add(v.regra); }
  }
  if (novos.length) {
    console.error(`\nLES v3: ${novos.length} erro(s) novo(s). Corrija antes de publicar.`);
    process.exit(1);
  }
  if (!somente) console.log(`LES v3: ok (${avisos.length} aviso(s); erros antigos da base não crescem).`);
}

if (import.meta.url === `file://${process.argv[1]}`) main();
