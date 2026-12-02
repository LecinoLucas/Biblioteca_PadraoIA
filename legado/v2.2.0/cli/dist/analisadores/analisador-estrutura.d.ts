export interface AnaliseEstrutura {
    modulos: string[];
    possuiDocker: boolean;
    possuiCI: boolean;
    possuiDocs: boolean;
}
export declare function analisarEstrutura(diretorioAlvo: string): AnaliseEstrutura;
