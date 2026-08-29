export interface ContextoProjeto {
    tipoProjeto: 'NOVO' | 'EXISTENTE';
    nomeProjeto: string;
    diretorio: string;
    stack: {
        linguagem: string;
        backend: string;
        frontend: string;
        banco: string;
        orm: string;
        testes: string;
    };
    modulosIdentificados: string[];
    possuiDocker: boolean;
    possuiCI: boolean;
}
export declare function gerarContextoIA(contexto: ContextoProjeto): string;
