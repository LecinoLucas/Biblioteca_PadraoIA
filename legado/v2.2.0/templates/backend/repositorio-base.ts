/**
 * Interface genérica de repositório no padrão LES
 */
export interface RepositorioBase<Entidade, CriarDTO, AtualizarDTO> {
  criar(dados: CriarDTO): Promise<Entidade>;
  obterPorId(id: string): Promise<Entidade | null>;
  listarPaginado(pagina: number, limite: number, filtros?: Record<string, unknown>): Promise<{
    itens: Entidade[];
    total: number;
    paginaAtual: number;
    totalPaginas: number;
  }>;
  atualizar(id: string, dados: AtualizarDTO): Promise<Entidade>;
  excluirLogico(id: string, usuarioId: string): Promise<void>;
  restaurar(id: string): Promise<Entidade>;
}
