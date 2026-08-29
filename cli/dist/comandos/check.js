import path from 'path';
import fs from 'fs';
import { banner, logSucesso, logAviso, logErro, cores } from '../utilitarios/formatador.js';
import { lerArquivoTexto } from '../utilitarios/arquivo.js';
export async function executarCheck(opcoes = {}) {
    banner();
    const dir = opcoes.cwd || process.cwd();
    console.log(`${cores.negrito}Executando Quality Gate Determinístico do LES:${cores.reset}\n`);
    const agentsPath = path.join(dir, 'AGENTS.md');
    const claudePath = path.join(dir, 'CLAUDE.md');
    const arqPath = path.join(dir, 'docs', 'arquitetura.md');
    const decisoesPath = path.join(dir, 'docs', 'decisoes');
    const manifestPath = path.join(dir, '.les', 'manifest.json');
    const envPath = path.join(dir, '.env');
    const gitignorePath = path.join(dir, '.gitignore');
    // Checagem de conteúdo do AGENTS.md
    const conteudoAgents = fs.existsSync(agentsPath) ? lerArquivoTexto(agentsPath) || '' : '';
    const temVersaoLes = conteudoAgents.includes('LES_VERSION') || /v\d+\.\d+/i.test(conteudoAgents);
    const temDoD = conteudoAgents.includes('Definition of Done') || conteudoAgents.includes('DoD');
    // Checagem de proteção de secrets
    let secretsProtegidos = true;
    if (fs.existsSync(envPath)) {
        const conteudoGitignore = fs.existsSync(gitignorePath) ? lerArquivoTexto(gitignorePath) || '' : '';
        secretsProtegidos = conteudoGitignore.includes('.env');
    }
    const checks = [
        {
            item: 'Contrato Mestre (AGENTS.md)',
            detalhe: 'Arquivo base de governança e regras de domínio',
            passou: fs.existsSync(agentsPath),
            obrigatorio: true
        },
        {
            item: 'Versão do LES Registrada',
            detalhe: 'Identificador de versão do padrão presente no AGENTS.md',
            passou: temVersaoLes,
            obrigatorio: true
        },
        {
            item: 'Ponto de Entrada IA (CLAUDE.md)',
            detalhe: 'Instruções de início rápido para Claude Code e agentes',
            passou: fs.existsSync(claudePath),
            obrigatorio: true
        },
        {
            item: 'Documentação da Arquitetura Real',
            detalhe: 'docs/arquitetura.md descrevendo o estado real do sistema',
            passou: fs.existsSync(arqPath),
            obrigatorio: true
        },
        {
            item: 'Repositório de ADRs (docs/decisoes/)',
            detalhe: 'Diretório para registro de decisões arquiteturais',
            passou: fs.existsSync(decisoesPath),
            obrigatorio: true
        },
        {
            item: 'Manifesto de Metadados (.les/manifest.json)',
            detalhe: 'Metadados da stack e versão para auditorias determinísticas',
            passou: fs.existsSync(manifestPath),
            obrigatorio: false
        },
        {
            item: 'Proteção de Segredos & Variáveis (.env)',
            detalhe: 'Garantir que arquivos .env estejam no .gitignore',
            passou: secretsProtegidos,
            obrigatorio: true
        },
        {
            item: 'Definition of Done (DoD) Ativa',
            detalhe: 'Critérios de conclusão de tarefas definidos no contrato',
            passou: temDoD,
            obrigatorio: true
        }
    ];
    let falhasObrigatorias = 0;
    let avisos = 0;
    for (const c of checks) {
        if (c.passou) {
            logSucesso(`${c.item} — ${cores.cinza}${c.detalhe}${cores.reset}`);
        }
        else if (c.obrigatorio) {
            logErro(`FALHA: ${c.item} — ${c.detalhe}`);
            falhasObrigatorias++;
        }
        else {
            logAviso(`OPCIONAL: ${c.item} ausente — ${c.detalhe}`);
            avisos++;
        }
    }
    console.log(`\n${cores.negrito}Resumo do Check:${cores.reset}`);
    console.log(`  Validações Realizadas: ${checks.length}`);
    console.log(`  Aprovados: ${cores.verde}${checks.filter(c => c.passou).length}${cores.reset}`);
    console.log(`  Falhas Críticas: ${falhasObrigatorias > 0 ? `${cores.vermelho}${falhasObrigatorias}${cores.reset}` : `${cores.verde}0${cores.reset}`}`);
    if (falhasObrigatorias === 0) {
        console.log(`\n${cores.verde}${cores.negrito}✔ QUALITY GATE APROVADO:${cores.reset} Todos os checks determinísticos do LES foram satisfeitos.`);
    }
    else {
        console.log(`\n${cores.vermelho}${cores.negrito}✖ QUALITY GATE REPROVADO:${cores.reset} Corrija as pendências acima antes de submeter a release.`);
    }
}
