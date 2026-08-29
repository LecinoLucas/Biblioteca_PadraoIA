#!/usr/bin/env node
import { executarInit } from './comandos/init.js';
import { executarAudit } from './comandos/audit.js';
import { executarCheck } from './comandos/check.js';
import { executarUpdate } from './comandos/update.js';
import { LES_VERSAO, LES_NOME } from './constantes.js';
import { banner, logErro, cores } from './utilitarios/formatador.js';
function exibirAjuda() {
    banner();
    console.log(`
${cores.negrito}USO:${cores.reset}
  npx @lecinolucas/les <comando> [opções]

${cores.negrito}COMANDOS DISPONÍVEIS:${cores.reset}
  ${cores.ciano}init${cores.reset}     Inicializa o LES no projeto atual (cria AGENTS.md, CLAUDE.md e docs/arquitetura.md)
  ${cores.ciano}audit${cores.reset}    Audita a conformidade do projeto com os padrões LES
  ${cores.ciano}check${cores.reset}    Executa o Quality Gate de governança e segurança
  ${cores.ciano}update${cores.reset}   Verifica e aplica atualizações não-destrutivas do padrão LES

${cores.negrito}OPÇÕES DO COMANDO INIT:${cores.reset}
  ${cores.verde}--yes, -y${cores.reset}     Executa em modo não interativo com configurações padrão
  ${cores.verde}--force, -f${cores.reset}   Sobrescreve arquivos criando backups automáticos (.bak)
  ${cores.verde}--ai${cores.reset}          Gera contexto estruturado otimizado para consumo por agentes de IA
  ${cores.verde}--help, -h${cores.reset}    Exibe este menu de ajuda
  ${cores.verde}--version, -v${cores.reset} Exibe a versão instalada da CLI
`);
}
async function main() {
    const args = process.argv.slice(2);
    const comando = args[0] || 'init';
    if (args.includes('--help') || args.includes('-h')) {
        exibirAjuda();
        process.exit(0);
    }
    if (args.includes('--version') || args.includes('-v')) {
        console.log(`${LES_NOME} v${LES_VERSAO}`);
        process.exit(0);
    }
    const opcoes = {
        yes: args.includes('--yes') || args.includes('-y'),
        force: args.includes('--force') || args.includes('-f'),
        ai: args.includes('--ai')
    };
    try {
        switch (comando) {
            case 'init':
                await executarInit(opcoes);
                break;
            case 'audit':
                await executarAudit();
                break;
            case 'check':
                await executarCheck();
                break;
            case 'update':
                await executarUpdate(opcoes);
                break;
            default:
                logErro(`Comando desconhecido: "${comando}".`);
                exibirAjuda();
                process.exit(1);
        }
    }
    catch (err) {
        logErro(`Erro ao executar comando: ${err?.message || err}`);
        process.exit(1);
    }
}
main();
