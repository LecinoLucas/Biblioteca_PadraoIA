// Única porta de entrada do módulo.
import { createItensRepository } from "./itens.repository.js";
import { registerItensRoutes } from "./itens.routes.js";
import { createItensService } from "./itens.service.js";

export async function itensPlugin(app) {
  registerItensRoutes(app, createItensService(createItensRepository()));
}
