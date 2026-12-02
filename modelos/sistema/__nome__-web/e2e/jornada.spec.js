// Jornada crítica de ponta a ponta (a API de verdade). Poucos testes, os que mais importam: criar, buscar, editar, apagar,
// erro de validação, tema, offline e acessibilidade. Locators por papel/rótulo/texto e assertions que esperam sozinhas (sem sleep).
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const nomeUnico = () => `Item ${Date.now()}-${Math.floor(Math.random() * 1e6)}`;

test("criar, buscar, editar e apagar um item", async ({ page }) => {
  const nome = nomeUnico();
  await page.goto("/itens");
  await page.getByRole("button", { name: "Novo item" }).first().click();
  const janela = page.getByRole("dialog");
  await janela.getByLabel("Nome").fill(nome);
  await janela.getByRole("button", { name: "Salvar" }).click();
  await expect(page.getByText("Item criado.")).toBeVisible();

  await page.getByPlaceholder("Buscar por nome...").fill(nome);
  const linha = page.getByRole("row", { name: new RegExp(nome) });
  await expect(linha).toHaveCount(1);
  await expect(page).toHaveURL(/q=/); // o filtro vai para a URL

  await linha.getByRole("button", { name: "Editar" }).click();
  await janela.getByLabel("Nome").fill(`${nome} editado`);
  await janela.getByRole("button", { name: "Salvar" }).click();
  await expect(page.getByText("Item atualizado.")).toBeVisible();

  await page.getByPlaceholder("Buscar por nome...").fill(`${nome} editado`);
  await page.getByRole("row", { name: new RegExp(`${nome} editado`) }).getByRole("button", { name: "Apagar" }).click();
  await page.getByRole("dialog").getByRole("button", { name: "Apagar" }).click();
  await expect(page.getByText("Item apagado.")).toBeVisible();
  await expect(page.getByText("Nada encontrado")).toBeVisible();
});

test("nome curto mostra o erro da API em português dentro da janela", async ({ page }) => {
  await page.goto("/itens");
  await page.getByRole("button", { name: "Novo item" }).first().click();
  const janela = page.getByRole("dialog");
  await janela.getByLabel("Nome").fill("a");
  await janela.getByRole("button", { name: "Salvar" }).click();
  await expect(janela.getByRole("alert")).toContainText("ao menos 2 letras");
});

test("tema claro/escuro troca e fica salvo", async ({ page }) => {
  await page.goto("/");
  const antes = await page.evaluate(() => document.documentElement.dataset.theme);
  await page.getByRole("button", { name: /Usar tema/ }).click();
  await expect.poll(() => page.evaluate(() => document.documentElement.dataset.theme)).not.toBe(antes);
  await page.reload();
  await expect.poll(() => page.evaluate(() => document.documentElement.dataset.theme)).not.toBe(antes);
});

test("PWA: manifest válido e, sem internet, o app abre com o aviso e a lista em cache", async ({ page, context }) => {
  // 1ª visita: o service worker instala e assume a página. 2ª visita já passa por ele e guarda a lista em cache.
  await page.goto("/");
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.goto("/itens");
  await expect(page.getByRole("table")).toBeVisible();
  const manifesto = await page.request.get("/manifest.webmanifest");
  const m = await manifesto.json();
  expect(m.display).toBe("standalone");
  expect(m.icons.map((i) => i.sizes)).toEqual(expect.arrayContaining(["192x192", "512x512"]));
  await context.setOffline(true);
  await page.reload();
  await expect(page.getByText("Você está sem internet")).toBeVisible();
  await expect(page.getByRole("table")).toBeVisible();
});

for (const tema of ["dark", "light"]) {
  test(`acessibilidade (axe) sem violações no tema ${tema}`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: tema });
    await page.addInitScript((t) => localStorage.setItem("tema", t), tema);
    for (const rota of ["/", "/itens"]) {
      await page.goto(rota);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
      expect(violations.map((v) => `${v.id}: ${v.help}`), `${rota}`).toEqual([]);
    }
  });
}
