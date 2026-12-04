// Rota: só HTTP (lê o pedido, chama o serviço, responde). Nada de regra de negócio nem de banco aqui.
export function registerSaudeRoutes(app, service) {
  app.get("/", async () => ({ success: true, data: await service.situacao() }));
}
