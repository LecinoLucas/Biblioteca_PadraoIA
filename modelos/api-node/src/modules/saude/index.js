// Única porta de entrada do módulo: outros módulos importam só este arquivo.
import { createSaudeRepository } from "./saude.repository.js";
import { registerSaudeRoutes } from "./saude.routes.js";
import { createSaudeService } from "./saude.service.js";

export async function saudePlugin(app) {
  registerSaudeRoutes(app, createSaudeService(createSaudeRepository()));
}
