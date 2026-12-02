import { createApp } from "./app.js";
import { config } from "./config.js";

createApp().listen(config.porta, () => console.log(`[{{nome}}-api] rodando na porta ${config.porta}`));
