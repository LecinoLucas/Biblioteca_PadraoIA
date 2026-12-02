export interface OpcoesEscrita {
    forcar?: boolean;
    criarBackup?: boolean;
}
export declare function arquivoExiste(caminhoAbsoluto: string): boolean;
export declare function garantirDiretorio(caminhoDiretorio: string): void;
export declare function salvarArquivoSeguro(caminhoArquivo: string, conteudo: string, opcoes?: OpcoesEscrita): {
    salvo: boolean;
    backupCriado?: string;
    motivo?: string;
};
export declare function lerArquivoTexto(caminho: string): string | null;
