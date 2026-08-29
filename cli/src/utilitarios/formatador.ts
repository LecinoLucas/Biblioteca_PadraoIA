import { LES_VERSAO, LES_NOME, LES_LEMA } from '../constantes.js';

export const cores = {
  reset: '\x1b[0m',
  negrito: '\x1b[1m',
  verde: '\x1b[32m',
  azul: '\x1b[34m',
  amarelo: '\x1b[33m',
  vermelho: '\x1b[31m',
  ciano: '\x1b[36m',
  cinza: '\x1b[90m',
  magenta: '\x1b[35m'
};

export function banner(): void {
  console.log(`
${cores.ciano}${cores.negrito}================================================================================
  ${LES_NOME} — CLI Oficial v${LES_VERSAO}
  ${cores.cinza}"${LES_LEMA}"${cores.ciano}
================================================================================${cores.reset}
`);
}

export function logSucesso(msg: string): void {
  console.log(`${cores.verde}✔ ${msg}${cores.reset}`);
}

export function logInfo(msg: string): void {
  console.log(`${cores.azul}ℹ ${msg}${cores.reset}`);
}

export function logAviso(msg: string): void {
  console.log(`${cores.amarelo}⚠ ${msg}${cores.reset}`);
}

export function logErro(msg: string): void {
  console.log(`${cores.vermelho}✖ ${msg}${cores.reset}`);
}

export function logDestaque(titulo: string, valor: string): void {
  console.log(`  ${cores.negrito}${titulo}:${cores.reset} ${cores.ciano}${valor}${cores.reset}`);
}
