// Repositório: o único arquivo do módulo que fala com o banco (troque por Prisma quando houver banco).
export function createSaudeRepository() {
  return {
    async bancoRespondendo() {
      return true;
    },
  };
}
