// Repositório: o único arquivo do módulo que fala com o banco.
// Aqui é memória, para o exemplo rodar sem banco. Troque por Prisma mantendo os mesmos métodos.
import { uuidv7 } from "../shared/uuidv7.js";

export function createItensRepository() {
  const itens = new Map();
  const agora = () => new Date().toISOString();
  for (const nome of ["Primeiro item", "Segundo item", "Terceiro item"]) {
    const id = uuidv7();
    itens.set(id, { id, nome, descricao: "Exemplo para você apagar ou editar.", ativo: true, criadoEm: agora(), atualizadoEm: agora() });
  }
  return {
    async listar({ q, page, pageSize }) {
      const todos = [...itens.values()].sort((a, b) => (a.id < b.id ? 1 : -1)); // UUID v7: mais novo primeiro
      const filtrados = q ? todos.filter((i) => i.nome.toLowerCase().includes(q.toLowerCase())) : todos;
      return { items: filtrados.slice((page - 1) * pageSize, page * pageSize), total: filtrados.length };
    },
    async buscar(id) {
      return itens.get(id) ?? null;
    },
    async buscarPorNome(nome) {
      return [...itens.values()].find((i) => i.nome.toLowerCase() === nome.toLowerCase()) ?? null;
    },
    async criar(dados) {
      const item = { id: uuidv7(), descricao: "", ...dados, criadoEm: agora(), atualizadoEm: agora() };
      itens.set(item.id, item);
      return item;
    },
    async atualizar(id, dados) {
      const atual = itens.get(id);
      if (!atual) return null;
      const novo = { ...atual, ...dados, atualizadoEm: agora() };
      itens.set(id, novo);
      return novo;
    },
    async apagar(id) {
      return itens.delete(id);
    },
  };
}
