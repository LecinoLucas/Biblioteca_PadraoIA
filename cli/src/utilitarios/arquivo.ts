import fs from 'fs';
import path from 'path';
import { logInfo, logAviso, logSucesso } from './formatador.js';

export interface OpcoesEscrita {
  forcar?: boolean;
  criarBackup?: boolean;
}

export function arquivoExiste(caminhoAbsoluto: string): boolean {
  return fs.existsSync(caminhoAbsoluto);
}

export function garantirDiretorio(caminhoDiretorio: string): void {
  if (!fs.existsSync(caminhoDiretorio)) {
    fs.mkdirSync(caminhoDiretorio, { recursive: true });
  }
}

export function salvarArquivoSeguro(
  caminhoArquivo: string,
  conteudo: string,
  opcoes: OpcoesEscrita = { forcar: false, criarBackup: true }
): { salvo: boolean; backupCriado?: string; motivo?: string } {
  const dir = path.dirname(caminhoArquivo);
  garantirDiretorio(dir);

  if (fs.existsSync(caminhoArquivo)) {
    if (!opcoes.forcar) {
      if (opcoes.criarBackup) {
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        const nomeBackup = `${caminhoArquivo}.bak-${timestamp}`;
        fs.copyFileSync(caminhoArquivo, nomeBackup);
        logAviso(`Arquivo existente encontrado. Backup criado em: ${path.basename(nomeBackup)}`);
        fs.writeFileSync(caminhoArquivo, conteudo.trim() + '\n', 'utf-8');
        logSucesso(`Arquivo atualizado: ${path.basename(caminhoArquivo)}`);
        return { salvo: true, backupCriado: nomeBackup };
      }
      return { salvo: false, motivo: 'Arquivo existente (use --force para sobrescrever sem backup)' };
    }
  }

  fs.writeFileSync(caminhoArquivo, conteudo.trim() + '\n', 'utf-8');
  logSucesso(`Criado: ${path.basename(caminhoArquivo)}`);
  return { salvo: true };
}

export function lerArquivoTexto(caminho: string): string | null {
  try {
    if (fs.existsSync(caminho)) {
      return fs.readFileSync(caminho, 'utf-8');
    }
  } catch {
    return null;
  }
  return null;
}
