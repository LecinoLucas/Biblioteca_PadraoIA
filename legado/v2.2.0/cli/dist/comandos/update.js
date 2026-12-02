import path from 'path';
import fs from 'fs';
import { banner, logInfo, logSucesso, logAviso, logDestaque } from '../utilitarios/formatador.js';
import { LES_VERSAO } from '../constantes.js';
import { lerArquivoTexto } from '../utilitarios/arquivo.js';
export async function executarUpdate(opcoes = {}) {
    banner();
    const dir = opcoes.cwd || process.cwd();
    logInfo(`Verificando atualizações do LES para o projeto em: ${dir}`);
    const agentsPath = path.join(dir, 'AGENTS.md');
    const manifestPath = path.join(dir, '.les', 'manifest.json');
    if (!fs.existsSync(agentsPath) && !fs.existsSync(manifestPath)) {
        logAviso('Projeto ainda não inicializado com o LES. Execute primeiro: npx @lecinolucas/les init');
        return;
    }
    let versaoAtual = '1.0.0';
    if (fs.existsSync(manifestPath)) {
        try {
            const manifest = JSON.parse(lerArquivoTexto(manifestPath) || '{}');
            if (manifest.versaoLes)
                versaoAtual = manifest.versaoLes;
        }
        catch {
            // fallback para AGENTS.md
        }
    }
    if (versaoAtual === '1.0.0' && fs.existsSync(agentsPath)) {
        const conteudo = lerArquivoTexto(agentsPath) || '';
        const matchVersao = conteudo.match(/LES_VERSION:\s*([0-9.]+)/i) || conteudo.match(/v([0-9.]+)/i);
        if (matchVersao)
            versaoAtual = matchVersao[1];
    }
    logDestaque('Versão do LES no Projeto', `v${versaoAtual}`);
    logDestaque('Versão Mais Recente da CLI', `v${LES_VERSAO}`);
    if (versaoAtual === LES_VERSAO) {
        logSucesso('O projeto já está utilizando a versão mais recente do LES!');
    }
    else {
        logInfo(`Nova versão disponível: v${LES_VERSAO}. Para atualizar de forma não-destrutiva com backup, execute: npx @lecinolucas/les init`);
    }
}
