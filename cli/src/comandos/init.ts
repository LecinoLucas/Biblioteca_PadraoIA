import path from 'path';
import { detectarTipoProjeto } from '../analisadores/detector-projeto.js';
import { detectarStack } from '../analisadores/detector-stack.js';
import { analisarEstrutura } from '../analisadores/analisador-estrutura.js';
import { gerarAgentsMd } from '../geradores/gerador-agents.js';
import { gerarClaudeMd } from '../geradores/gerador-claude.js';
import { gerarArquiteturaMd } from '../geradores/gerador-arquitetura.js';
import { salvarArquivoSeguro, garantirDiretorio } from '../utilitarios/arquivo.js';
import { gerarContextoIA, ContextoProjeto } from '../utilitarios/contexto-ai.js';
import { banner, logSucesso, logInfo, logAviso, logDestaque, cores } from '../utilitarios/formatador.js';
import { LES_VERSAO } from '../constantes.js';


export interface OpcoesInit {
  yes?: boolean;
  force?: boolean;
  ai?: boolean;
  cwd?: string;
}

export async function executarInit(opcoes: OpcoesInit = {}): Promise<void> {
  const diretorioAlvo = opcoes.cwd || process.cwd();
  const nomeProjeto = path.basename(diretorioAlvo) || 'meu-projeto';

  if (!opcoes.ai) {
    banner();
  }

  logInfo(`Analisando diretório: ${diretorioAlvo}`);

  // Passo 1: Detectar tipo de projeto
  const tipoProjeto = detectarTipoProjeto(diretorioAlvo);
  logDestaque('Cenário Detectado', tipoProjeto === 'NOVO' ? 'Projeto Novo (Greenfield)' : 'Projeto Existente (Adaptativo)');

  // Passo 2: Detectar Stack
  const stack = detectarStack(diretorioAlvo);
  logDestaque('Linguagem / Runtime', stack.linguagem);
  logDestaque('Backend', stack.backend);
  logDestaque('Frontend', stack.frontend);
  logDestaque('Banco / ORM', `${stack.banco} (${stack.orm})`);

  // Passo 3: Analisar Estrutura
  const estrutura = analisarEstrutura(diretorioAlvo);
  logDestaque('Módulos Mapeados', estrutura.modulos.join(', '));

  const contexto: ContextoProjeto = {
    tipoProjeto,
    nomeProjeto,
    diretorio: diretorioAlvo,
    stack,
    modulosIdentificados: estrutura.modulos,
    possuiDocker: estrutura.possuiDocker,
    possuiCI: estrutura.possuiCI
  };

  // Modo IA: despejar contexto estruturado se solicitado
  if (opcoes.ai) {
    console.log(gerarContextoIA(contexto));
  }

  logInfo('Gerando arquivos de governança do LES...');

  const opcoesEscrita = {
    forcar: !!opcoes.force,
    criarBackup: true
  };

  // Gerar AGENTS.md
  const conteudoAgents = gerarAgentsMd(contexto);
  salvarArquivoSeguro(path.join(diretorioAlvo, 'AGENTS.md'), conteudoAgents, opcoesEscrita);

  // Gerar CLAUDE.md
  const conteudoClaude = gerarClaudeMd(contexto);
  salvarArquivoSeguro(path.join(diretorioAlvo, 'CLAUDE.md'), conteudoClaude, opcoesEscrita);

  // Gerar docs/arquitetura.md
  const docsDir = path.join(diretorioAlvo, 'docs');
  garantirDiretorio(docsDir);
  const conteudoArquitetura = gerarArquiteturaMd(contexto);
  salvarArquivoSeguro(path.join(docsDir, 'arquitetura.md'), conteudoArquitetura, opcoesEscrita);

  // Gerar .les/manifest.json (Metadados do LES)
  const lesDir = path.join(diretorioAlvo, '.les');
  garantirDiretorio(lesDir);
  const manifest = {
    versaoLes: LES_VERSAO,
    tipoProjeto: contexto.tipoProjeto,
    nomeProjeto: contexto.nomeProjeto,
    dataInicializacao: new Date().toISOString(),
    stack: contexto.stack,
    modulos: contexto.modulosIdentificados
  };
  salvarArquivoSeguro(path.join(lesDir, 'manifest.json'), JSON.stringify(manifest, null, 2), { forcar: true, criarBackup: false });

  // Criar pasta de decisões se não existir
  garantirDiretorio(path.join(docsDir, 'decisoes'));

  console.log(`
${cores.verde}${cores.negrito}================================================================================
  ✔ Inicialização concluída com sucesso!
================================================================================${cores.reset}
  ${cores.negrito}Arquivos Gerados:${cores.reset}
  - ${cores.ciano}AGENTS.md${cores.reset} (Fonte de verdade viva do projeto)
  - ${cores.ciano}CLAUDE.md${cores.reset} (Ponto de entrada para Claude Code)
  - ${cores.ciano}docs/arquitetura.md${cores.reset} (Documentação da arquitetura real)
  - ${cores.ciano}docs/decisoes/${cores.reset} (Pasta para registros de ADRs)
  - ${cores.ciano}.les/manifest.json${cores.reset} (Manifesto de metadados do LES)

  ${cores.cinza}A partir de agora, o projeto segue suas próprias regras locais.${cores.reset}
`);
}

