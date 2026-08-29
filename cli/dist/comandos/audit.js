import path from 'path';
import fs from 'fs';
import { banner, logInfo, logSucesso, logAviso, logDestaque, cores } from '../utilitarios/formatador.js';
export async function executarAudit(opcoes = {}) {
    banner();
    const dir = opcoes.cwd || process.cwd();
    logInfo(`Auditando conformidade arquitetural em: ${dir}`);
    let pontuacao = 100;
    const temAgents = fs.existsSync(path.join(dir, 'AGENTS.md'));
    const temClaude = fs.existsSync(path.join(dir, 'CLAUDE.md'));
    const temDocs = fs.existsSync(path.join(dir, 'docs', 'arquitetura.md'));
    console.log(`\n${cores.negrito}Diagnóstico de Governança:${cores.reset}`);
    if (temAgents) {
        logSucesso('AGENTS.md presente e configurado.');
    }
    else {
        logAviso('AGENTS.md ausente. Execute: npx @lecinolucas/les init');
        pontuacao -= 30;
    }
    if (temClaude) {
        logSucesso('CLAUDE.md presente para agentes de IA.');
    }
    else {
        logAviso('CLAUDE.md ausente.');
        pontuacao -= 15;
    }
    if (temDocs) {
        logSucesso('docs/arquitetura.md presente.');
    }
    else {
        logAviso('docs/arquitetura.md ausente.');
        pontuacao -= 20;
    }
    logDestaque('\nÍndice de Aderência LES', `${Math.max(0, pontuacao)}/100`);
}
