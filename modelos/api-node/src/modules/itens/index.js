// Única porta de entrada do módulo.
import { Router } from "express";
import { createItensRepository } from "./itens.repository.js";
import { registerItensRoutes } from "./itens.routes.js";
import { createItensService } from "./itens.service.js";

export function createItensRouter() {
  const router = Router();
  registerItensRoutes(router, createItensService(createItensRepository()));
  return router;
}
