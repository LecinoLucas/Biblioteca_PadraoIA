// Única porta de entrada do módulo: outros módulos importam só este arquivo.
import { Router } from "express";
import { createSaudeRepository } from "./saude.repository.js";
import { registerSaudeRoutes } from "./saude.routes.js";
import { createSaudeService } from "./saude.service.js";

export function createSaudeRouter() {
  const router = Router();
  registerSaudeRoutes(router, createSaudeService(createSaudeRepository()));
  return router;
}
