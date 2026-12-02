// Serviço: a regra de negócio. Fala com o repositório, nunca com o banco direto.
export function createSaudeService(repo) {
  return {
    async situacao() {
      return { servico: "{{nome}}-api", banco: await repo.bancoRespondendo() ? "ok" : "fora", horario: new Date().toISOString() };
    },
  };
}
