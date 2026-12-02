import { defineConfig, devices } from "@playwright/test";

// Teste de ponta a ponta com a API de verdade: sobe a API (porta 4000) e o site compilado (porta 4173) e usa o navegador como o usuário.
export default defineConfig({
  testDir: "./e2e",
  fullyParallel: false, // a API de exemplo guarda dados em memória: um teste por vez, cada um cria o que precisa
  retries: 0, // teste instável é bug a consertar, não a repetir (LES)
  reporter: [["list"]],
  use: { baseURL: "http://127.0.0.1:4173", trace: "retain-on-failure", screenshot: "only-on-failure" },
  projects: [
    { name: "computador", use: { ...devices["Desktop Chrome"] } },
    { name: "celular", use: { ...devices["Pixel 7"] } },
  ],
  webServer: [
    __SERVIDOR_API__,
    { command: "npm run build && npx vite preview --host 127.0.0.1 --port 4173 --strictPort", url: "http://127.0.0.1:4173", reuseExistingServer: !process.env.CI, timeout: 120_000 },
  ],
});
