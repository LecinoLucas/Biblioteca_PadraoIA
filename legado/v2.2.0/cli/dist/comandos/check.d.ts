export interface ResultadoCheck {
    item: string;
    detalhe: string;
    passou: boolean;
    obrigatorio: boolean;
}
export declare function executarCheck(opcoes?: {
    cwd?: string;
}): Promise<void>;
