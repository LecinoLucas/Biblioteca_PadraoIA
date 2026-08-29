import path from 'path';
import fs from 'fs';
import { banner, logInfo, logSucesso, logAviso, logDestaque } from '../utilitarios/formatador.js';
import { LES_VERSAO } from '../constantes.js';
import { lerArquivoTexto } from '../utilitarios/arquivo.js';

export async function executarUpdate(opcoes: { cwd?: string; force?: boolean } = {}): Promise<void> {
  banner();
  const dir = opcoes.cwd || process.cwd();
  logInfo(`Verificando atualizações do LES para o projeto em: ${dir}`);

  const agentsPath = path.join(dir, 'AGENTS.md');
  if (!fs.existsSync(agentsPath)) {
    logAviso('Projeto ainda não inicializado com o LES. Execute primeiro: npx @lecinolucas/les init');
    return;
  }

  const conteudo = lerArquivoTexto(agentsPath) || '';
  const matchVersao = conteudo.match(/LES_VERSION:\s*([0-9.]+)/i);
  const versaoAtual = matchVersao ? matchVersao[1] : '1.0.0';

  logDestaque('Versão do LES no Projeto', versaoAtual);
  logDestaque('Versão Mais Recente da CLI', LES_VERSAO);

  if (versaoAtual === LES_VERSAO) {
    logSucesso('O projeto já está utilizando a versão mais recente do LES!');
  } else {
    logInfo(`Nova versão disponível: v${LES_VERSAO}. Para atualizar de forma não-destrutiva com backup, execute: npx @lecinolucas/les init`);
  }
}
