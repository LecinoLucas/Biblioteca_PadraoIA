import { CriarFaturaDTO } from './dto-base';

export interface FaturaEntidade {
  id: string;
  clienteId: string;
  valorTotal: number;
  dataVencimento: Date;
  status: 'PENDENTE' | 'PAGO' | 'CANCELADO';
  criadoEm: Date;
  atualizadoEm: Date;
}

export interface FaturaRepositorio {
  salvar(fatura: Partial<FaturaEntidade>): Promise<FaturaEntidade>;
  buscarPorId(id: string): Promise<FaturaEntidade | null>;
}

/**
 * Exemplo de Service com regra de negócio pura em português
 */
export class CriarFaturaServico {
  constructor(private readonly faturaRepositorio: FaturaRepositorio) {}

  async executar(dados: CriarFaturaDTO): Promise<FaturaEntidade> {
    // 1. Regra de Negócio: Não emitir fatura com vencimento retroativo
    const dataVencimento = new Date(dados.dataVencimento);
    if (dataVencimento < new Date()) {
      throw new Error('DATA_VENCIMENTO_INVALIDA: A data de vencimento não pode ser no passado.');
    }

    // 2. Persistência isolada
    const novaFatura = await this.faturaRepositorio.salvar({
      clienteId: dados.clienteId,
      valorTotal: dados.valorTotal,
      dataVencimento: dataVencimento,
      status: 'PENDENTE'
    });

    return novaFatura;
  }
}
