export interface StackDetectada {
    linguagem: string;
    backend: string;
    frontend: string;
    banco: string;
    orm: string;
    testes: string;
}
export declare function detectarStack(diretorioAlvo: string): StackDetectada;
