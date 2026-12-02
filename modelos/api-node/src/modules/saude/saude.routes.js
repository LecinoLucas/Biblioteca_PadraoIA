// Rota: só HTTP (lê o pedido, chama o serviço, responde). Nada de regra de negócio nem de banco aqui.
export function registerSaudeRoutes(router, service) {
  router.get("/", async (_req, res, next) => {
    try {
      res.json({ success: true, data: await service.situacao() });
    } catch (err) {
      next(err);
    }
  });
}
