import { LES_VERSAO, LES_LEMA } from '../constantes.js';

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

export function gerarContextoIA(contexto: ContextoProjeto): string {
  return JSON.stringify(
    {
      padrao: 'Lucas Engineering Standard (LES)',
      versao: LES_VERSAO,
      lema: LES_LEMA,
      projeto: {
        tipo: contexto.tipoProjeto,
        nome: contexto.nomeProjeto,
        stack: contexto.stack,
        modulos: contexto.modulosIdentificados,
        infraestrutura: {
          docker: contexto.possuiDocker,
          ciCd: contexto.possuiCI
        }
      },
      instrucoesParaAgente: [
        'Leia AGENTS.md e docs/arquitetura.md gerados na raiz do projeto.',
        'Siga as diretrizes de código em português para regras de domínio.',
        'Respeite as fronteiras dos módulos sem acoplamento direto de repositórios.',
        'Toda resposta de erro deve utilizar o contrato canônico do LES com sucesso, codigo, mensagem, detalhes e correlationId.',
        'Valide a Definition of Done (DoD) antes de concluir qualquer feature.'
      ]
    },
    null,
    2
  );
}
