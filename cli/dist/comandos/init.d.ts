export interface OpcoesInit {
    yes?: boolean;
    force?: boolean;
    ai?: boolean;
    cwd?: string;
}
export declare function executarInit(opcoes?: OpcoesInit): Promise<void>;
