// Rota: só HTTP. Valida a entrada (zod), chama o serviço e responde no formato do contrato.
import { atualizarItemSchema, criarItemSchema, listarItensSchema, primeiraMensagem } from "./itens.schemas.js";

export function registerItensRoutes(router, service) {
  const comTratamento = (fn) => async (req, res, next) => {
    try {
      await fn(req, res);
    } catch (err) {
      next(err);
    }
  };
  const entrada = (schema, dados, res) => {
    const r = schema.safeParse(dados);
    if (!r.success) res.status(422).json({ success: false, message: primeiraMensagem(r.error) });
    return r.success ? r.data : null;
  };

  router.get("/", comTratamento(async (req, res) => {
    const filtros = entrada(listarItensSchema, req.query, res);
    if (filtros) res.json({ success: true, data: await service.listar(filtros) });
  }));
  router.get("/:id", comTratamento(async (req, res) => res.json({ success: true, data: await service.obter(req.params.id) })));
  router.post("/", comTratamento(async (req, res) => {
    const dados = entrada(criarItemSchema, req.body ?? {}, res);
    if (dados) res.status(201).json({ success: true, data: await service.criar(dados) });
  }));
  router.patch("/:id", comTratamento(async (req, res) => {
    const dados = entrada(atualizarItemSchema, req.body ?? {}, res);
    if (dados) res.json({ success: true, data: await service.atualizar(req.params.id, dados) });
  }));
  router.delete("/:id", comTratamento(async (req, res) => {
    await service.apagar(req.params.id);
    res.json({ success: true });
  }));
}
