import { createApp } from "./app.js";

const porta = Number(process.env.PORT || 4000);
createApp().listen(porta, () => console.log(`[{{nome}}-api] rodando na porta ${porta}`));
