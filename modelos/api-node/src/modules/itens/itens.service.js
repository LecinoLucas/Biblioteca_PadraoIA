// Serviço: a regra de negócio (nome único, 404). Não conhece HTTP nem banco.
import { ErroDeRegra } from "../shared/erros.js";
import { paginar } from "../shared/paginacao.js";

export function createItensService(repo) {
  const existente = async (id) => {
    const item = await repo.buscar(id);
    if (!item) throw new ErroDeRegra(404, "Item não encontrado.");
    return item;
  };
  const nomeLivre = async (nome, idAtual) => {
    const outro = await repo.buscarPorNome(nome);
    if (outro && outro.id !== idAtual) throw new ErroDeRegra(409, "Já existe um item com esse nome.");
  };
  return {
    async listar(filtros) {
      const { items, total } = await repo.listar(filtros);
      return paginar(items, total, filtros);
    },
    obter: existente,
    async criar(dados) {
      await nomeLivre(dados.nome);
      return repo.criar(dados);
    },
    async atualizar(id, dados) {
      await existente(id);
      if (dados.nome) await nomeLivre(dados.nome, id);
      return repo.atualizar(id, dados);
    },
    async apagar(id) {
      await existente(id);
      await repo.apagar(id);
    },
  };
}
