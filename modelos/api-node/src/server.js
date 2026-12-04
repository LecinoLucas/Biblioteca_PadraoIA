import { createApp } from "./app.js";
import { config } from "./config.js";

const app = createApp();
await app.listen({ port: config.porta, host: "0.0.0.0" });
app.log.info(`rodando na porta ${config.porta}`);
