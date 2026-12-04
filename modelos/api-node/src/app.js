// Monta a API (Fastify): identificador de requisição, rotas dos módulos e respostas de erro no formato do contrato (docs/CONTRATO_API.md).
import helmet from "@fastify/helmet";
import Fastify from "fastify";
import pino from "pino";
import { config } from "./config.js";
import { itensPlugin } from "./modules/itens/index.js";
import { saudePlugin } from "./modules/saude/index.js";
import { ErroDeRegra } from "./modules/shared/erros.js";

export function createApp() {
  const app = Fastify({
    loggerInstance: pino({ name: "{{nome}}-api", level: config.nivelDeLog }),
    requestIdHeader: "x-request-id",
    bodyLimit: 1024 * 1024,
    disableRequestLogging: true,
  });
  app.register(helmet);
  // Corpo vazio com Content-Type JSON (ex.: DELETE) é aceito; JSON quebrado continua recusado.
  app.addContentTypeParser("application/json", { parseAs: "string" }, (_req, corpo, feito) => {
    if (!corpo) return feito(null, undefined);
    try {
      feito(null, JSON.parse(corpo));
    } catch {
      const erro = new Error("JSON inválido");
      erro.statusCode = 400;
      erro.code = "FST_ERR_CTP_INVALID_JSON";
      feito(erro);
    }
  });
  app.addHook("onSend", async (req, reply) => {
    reply.header("X-Request-Id", req.id);
  });
  app.register(saudePlugin, { prefix: "/api/saude" });
  app.register(itensPlugin, { prefix: "/api/itens" });

  app.setNotFoundHandler((_req, reply) => reply.code(404).send({ success: false, message: "Endereço não encontrado." }));
  app.setErrorHandler((err, req, reply) => {
    if (err instanceof ErroDeRegra) return reply.code(err.status).send({ success: false, message: err.message });
    if (err.code === "FST_ERR_CTP_BODY_TOO_LARGE") return reply.code(413).send({ success: false, message: "O corpo da requisição é grande demais." });
    if (err.statusCode === 400 && String(err.code).startsWith("FST_ERR_CTP")) return reply.code(422).send({ success: false, message: "O corpo da requisição não é um JSON válido." });
    req.log.error({ requestId: req.id, path: req.url, err: err?.message }, "erro interno");
    return reply.code(500).send({ success: false, message: "Erro interno.", requestId: req.id });
  });
  return app;
}
