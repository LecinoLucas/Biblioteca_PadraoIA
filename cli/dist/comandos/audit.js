import path from 'path';
import fs from 'fs';
import { banner, logInfo, logSucesso, logAviso, logErro, cores } from '../utilitarios/formatador.js';
import { lerArquivoTexto } from '../utilitarios/arquivo.js';
export async function executarAudit(opcoes = {}) {
    banner();
    const dir = opcoes.cwd || process.cwd();
    logInfo(`Auditando conformidade arquitetural do LES em: ${dir}\n`);
    const agentsPath = path.join(dir, 'AGENTS.md');
    const arqPath = path.join(dir, 'docs', 'arquitetura.md');
    const decisoesPath = path.join(dir, 'docs', 'decisoes');
    const packageJsonPath = path.join(dir, 'package.json');
    const requirementsPath = path.join(dir, 'requirements.txt');
    const conteudoAgents = fs.existsSync(agentsPath) ? lerArquivoTexto(agentsPath) || '' : '';
    const conteudoArq = fs.existsSync(arqPath) ? lerArquivoTexto(arqPath) || '' : '';
    const categorias = [
        {
            nome: '1. Arquitetura & Modularidade',
            itens: [
                {
                    regra: 'Padrão Modular Monolith (H1)',
                    tipo: 'AUTOMATICO',
                    status: conteudoArq.includes('Modular Monolith') || conteudoAgents.includes('Modular Monolith') ? 'CONFORME' : 'REVISAO_NECESSARIA',
                    detalhe: 'Verifica se o padrão de monolito modular está estabelecido como padrão H1.'
                },
                {
                    regra: 'Isolamento de Fronteiras de Módulo',
                    tipo: 'QUALITATIVO',
                    status: 'REVISAO_NECESSARIA',
                    detalhe: 'Validar se módulos comunicam-se apenas via contratos públicos (index.ts) ou eventos.'
                }
            ]
        },
        {
            nome: '2. Banco de Dados & Migrations',
            itens: [
                {
                    regra: 'Contrato de Migrations Versionadas',
                    tipo: 'AUTOMATICO',
                    status: conteudoAgents.includes('Migrations') || conteudoAgents.includes('migrations') ? 'CONFORME' : 'NAO_CONFORME',
                    detalhe: 'Presença de diretrizes explícitas de migrations no contrato.'
                },
                {
                    regra: 'Integridade Referencial & Soft Delete',
                    tipo: 'QUALITATIVO',
                    status: 'REVISAO_NECESSARIA',
                    detalhe: 'Auditar tabelas para Foreign Keys explícitas e índices em colunas deletado_em.'
                }
            ]
        },
        {
            nome: '3. Segurança & Autenticação',
            itens: [
                {
                    regra: 'Deny-by-Default & OWASP',
                    tipo: 'AUTOMATICO',
                    status: conteudoAgents.includes('Deny-by-Default') || conteudoAgents.includes('OWASP') ? 'CONFORME' : 'NAO_CONFORME',
                    detalhe: 'Diretrizes de menor privilégio e prevenção contra injeção registradas.'
                },
                {
                    regra: 'Zero Secrets no Repositório',
                    tipo: 'AUTOMATICO',
                    status: !fs.existsSync(path.join(dir, '.env')) || fs.existsSync(path.join(dir, '.gitignore')) ? 'CONFORME' : 'NAO_CONFORME',
                    detalhe: 'Verifica se arquivos de segredos locais estão protegidos de commits.'
                }
            ]
        },
        {
            nome: '4. Frontend & UX Foundation',
            itens: [
                {
                    regra: 'Diretrizes da LES Frontend Foundation',
                    tipo: 'AUTOMATICO',
                    status: conteudoAgents.includes('Frontend') && (conteudoAgents.includes('UX') || conteudoAgents.includes('Design Tokens')) ? 'CONFORME' : 'NAO_CONFORME',
                    detalhe: 'Contrato contendo tokens semânticos, 9 estados e regras de corte de ruído.'
                },
                {
                    regra: 'Consistência de Design System & Componentes',
                    tipo: 'QUALITATIVO',
                    status: 'REVISAO_NECESSARIA',
                    detalhe: 'Inspecionar telas para ausência de cores hardcoded e reutilização de shadcn/ui.'
                }
            ]
        },
        {
            nome: '5. Testes & Qualidade',
            itens: [
                {
                    regra: 'Pirâmide de Testes Definida',
                    tipo: 'AUTOMATICO',
                    status: conteudoAgents.includes('Testes') || conteudoAgents.includes('Piramide') ? 'CONFORME' : 'NAO_CONFORME',
                    detalhe: 'Estratégia de testes unitários e de integração documentada.'
                },
                {
                    regra: 'Execução Real de Testes Automatizados',
                    tipo: 'QUALITATIVO',
                    status: 'REVISAO_NECESSARIA',
                    detalhe: 'Validar execução real de testes (npm test / pytest) em pipeline de CI.'
                }
            ]
        },
        {
            nome: '6. Governança & Decisões (ADRs)',
            itens: [
                {
                    regra: 'Pasta de ADRs (docs/decisoes/)',
                    tipo: 'AUTOMATICO',
                    status: fs.existsSync(decisoesPath) ? 'CONFORME' : 'NAO_CONFORME',
                    detalhe: 'Repositório para registro estruturado de decisões de arquitetura.'
                }
            ]
        }
    ];
    let totalAutomaticos = 0;
    let conformes = 0;
    let revisoes = 0;
    let naoConformes = 0;
    for (const cat of categorias) {
        console.log(`\n${cores.ciano}${cores.negrito}■ ${cat.nome}${cores.reset}`);
        for (const item of cat.itens) {
            if (item.tipo === 'AUTOMATICO')
                totalAutomaticos++;
            if (item.status === 'CONFORME') {
                conformes++;
                logSucesso(`${item.regra} — ${cores.cinza}${item.detalhe}${cores.reset}`);
            }
            else if (item.status === 'NAO_CONFORME') {
                naoConformes++;
                logErro(`NÃO CONFORME: ${item.regra} — ${item.detalhe}`);
            }
            else {
                revisoes++;
                logAviso(`[REVISÃO QUALITATIVA]: ${item.regra} — ${item.detalhe}`);
            }
        }
    }
    console.log(`\n${cores.negrito}================================================================================${cores.reset}`);
    console.log(`${cores.negrito}RESUMO DA AUDITORIA ARQUITETURAL LES:${cores.reset}`);
    console.log(`  Checks Automatizados Conformes: ${cores.verde}${conformes}${cores.reset} de ${totalAutomaticos}`);
    console.log(`  Itens com Não Conformidade: ${naoConformes > 0 ? `${cores.vermelho}${naoConformes}${cores.reset}` : `${cores.verde}0${cores.reset}`}`);
    console.log(`  Pontos com Revisão Qualitativa Necessária: ${cores.amarelo}${revisoes}${cores.reset}`);
    console.log(`${cores.cinza}  * Nota: O LES não emite notas 100/100 especulativas. Itens qualitativos devem ser validados via code review com humanos ou agentes de IA.${cores.reset}`);
    console.log(`${cores.negrito}================================================================================${cores.reset}`);
}
