// Rota: só HTTP. Valida a entrada (zod), chama o serviço e responde no formato do contrato.
// Erros lançados pelo serviço chegam ao tratador de erros do app (app.js).
import { atualizarItemSchema, criarItemSchema, listarItensSchema, primeiraMensagem } from "./itens.schemas.js";

export function registerItensRoutes(app, service) {
  const entrada = (schema, dados, reply) => {
    const r = schema.safeParse(dados);
    if (!r.success) reply.code(422).send({ success: false, message: primeiraMensagem(r.error) });
    return r.success ? r.data : null;
  };

  app.get("/", async (req, reply) => {
    const filtros = entrada(listarItensSchema, req.query, reply);
    return filtros ? { success: true, data: await service.listar(filtros) } : reply;
  });
  app.get("/:id", async (req) => ({ success: true, data: await service.obter(req.params.id) }));
  app.post("/", async (req, reply) => {
    const dados = entrada(criarItemSchema, req.body ?? {}, reply);
    return dados ? reply.code(201).send({ success: true, data: await service.criar(dados) }) : reply;
  });
  app.patch("/:id", async (req, reply) => {
    const dados = entrada(atualizarItemSchema, req.body ?? {}, reply);
    return dados ? { success: true, data: await service.atualizar(req.params.id, dados) } : reply;
  });
  app.delete("/:id", async (req) => {
    await service.apagar(req.params.id);
    return { success: true };
  });
}
