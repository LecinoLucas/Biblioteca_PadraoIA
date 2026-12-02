// Monta a API: identificador de requisição, rotas dos módulos e respostas de erro no formato do contrato (docs/CONTRATO_API.md).
import crypto from "node:crypto";
import express from "express";
import helmet from "helmet";
import pino from "pino";
import { config } from "./config.js";
import { createItensRouter } from "./modules/itens/index.js";
import { createSaudeRouter } from "./modules/saude/index.js";
import { ErroDeRegra } from "./modules/shared/erros.js";

const log = pino({ name: "{{nome}}-api", level: config.nivelDeLog });

export function createApp() {
  const app = express();
  app.disable("x-powered-by");
  app.use(helmet());
  app.use((req, res, next) => {
    req.requestId = req.headers["x-request-id"] || crypto.randomUUID();
    res.setHeader("X-Request-Id", req.requestId);
    next();
  });
  app.use(express.json({ limit: "1mb" }));

  const api = express.Router();
  api.use("/saude", createSaudeRouter());
  api.use("/itens", createItensRouter());
  app.use("/api", api);

  app.use((_req, res) => res.status(404).json({ success: false, message: "Endereço não encontrado." }));
  app.use((err, req, res, next) => {
    if (res.headersSent) return next(err);
    if (err instanceof ErroDeRegra) return res.status(err.status).json({ success: false, message: err.message });
    if (err?.type === "entity.parse.failed") return res.status(422).json({ success: false, message: "O corpo da requisição não é um JSON válido." });
    if (err?.type === "entity.too.large") return res.status(413).json({ success: false, message: "O corpo da requisição é grande demais." });
    log.error({ requestId: req.requestId, path: req.originalUrl, err: err?.message }, "erro interno");
    return res.status(500).json({ success: false, message: "Erro interno.", requestId: req.requestId });
  });
  return app;
}
