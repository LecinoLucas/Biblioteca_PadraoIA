// LES-11: a FORMA do projeto bate com o tipo declarado em .les/projeto.json (a IA não escolhe arquitetura em silêncio).
// LES-12: telas só usam os componentes do kit (mudar o visual = mudar o kit e os tokens, uma vez).
import fs from "node:fs";
import path from "node:path";
import { ehTeste, violacao } from "../nucleo.mjs";

export const id = "LES-11";
export const titulo = "Forma do projeto igual ao tipo declarado (sistema = API + site separados); telas só com o kit de componentes";

export const STACKS_API = ["node", "python"];

export const TIPOS = {
  sistema: "API e site em serviços separados (<nome>-api e <nome>-web), módulos na API, tokens e kit no site",
  "site-estatico": "site simples sem back-end (exceção: precisa de ADR explicando o porquê)",
  biblioteca: "pacote sem tela e sem servidor",
};

function lerProjeto(raiz) {
  try { return JSON.parse(fs.readFileSync(path.join(raiz, ".les", "projeto.json"), "utf8")); } catch { return null; }
}
const subpastas = (raiz) => fs.readdirSync(raiz, { withFileTypes: true }).filter((e) => e.isDirectory() && !e.name.startsWith(".") && e.name !== "node_modules").map((e) => e.name);

export function conferir({ arquivos, raiz, config, rapido }) {
  const saida = [];
  const projeto = rapido ? undefined : lerProjeto(raiz); // a forma do projeto só se confere no projeto inteiro
  const f = (arq, msg, como, nivel = "erro", regra = id) => saida.push(violacao(regra, nivel, arq, 1, msg, como));

  if (projeto === undefined) {
    // modo rápido (um arquivo): só o kit abaixo
  } else if (!projeto) {
    f(".les/projeto.json", "o projeto não declarou o tipo", 'Crie .les/projeto.json com { "tipo": "sistema" | "site-estatico" | "biblioteca" }. Quem decide o tipo é o dono, não a IA: se não está claro, pergunte antes de criar qualquer arquivo.', "aviso");
  } else if (!TIPOS[projeto.tipo]) {
    f(".les/projeto.json", `tipo desconhecido: ${projeto.tipo}`, `Use um destes: ${Object.keys(TIPOS).join(", ")}.`);
  } else if (projeto.tipo === "sistema") {
    const pastas = subpastas(raiz);
    const api = pastas.find((p) => /-api$|^api$|^backend$|^server$/.test(p));
    const web = pastas.find((p) => /-web$|^web$|^frontend$|^client$/.test(p));
    const como = "Sistema = API e site separados: <nome>-api (Node, módulos rota → serviço → repositório) e <nome>-web (React, tokens e kit). Uma página estática solta não é um sistema.";
    if (!api) f("(raiz)", "tipo \"sistema\" sem pasta de API (<nome>-api, api, backend ou server)", como);
    if (!web) f("(raiz)", "tipo \"sistema\" sem pasta de site (<nome>-web, web, frontend ou client)", como);
    const temModulos = api && ["src", "app", ""].some((d) => ["modules", "modulos"].some((m) => fs.existsSync(path.join(raiz, api, d, m))));
    if (api && !temModulos) {
      f(`${api}`, "a API não tem a pasta modules (camadas modulares)", "Crie modules/<nome>/ (em src/ ou app/) com rotas, serviço e repositório (R2/R3).");
    }
    if (web) {
      const pkg = path.join(raiz, web, "package.json");
      const textoPkg = fs.existsSync(pkg) ? fs.readFileSync(pkg, "utf8") : "";
      const temManifesto = ["public", "src", ""].some((d) => ["manifest.webmanifest", "manifest.json"].some((m) => fs.existsSync(path.join(raiz, web, d, m))));
      const temSw = ["public", "src", ""].some((d) => ["sw.js", "service-worker.js", "serviceWorker.js"].some((m) => fs.existsSync(path.join(raiz, web, d, m))));
      // só o manifest não basta: sem service worker a loja não abre sem internet (já aconteceu: manifest sem sw)
      if (!/vite-plugin-pwa|workbox|serwist|next-pwa|@angular\/pwa/.test(textoPkg) && !temSw) {
        f(web, temManifesto ? "o site tem manifest mas não tem service worker (não abre sem internet)" : "o site do sistema não é um PWA (sem manifest nem service worker)", "Todo sistema novo é PWA (instalável e abre sem internet): use vite-plugin-pwa (manifest, ícones 192/512/maskable e service worker). O modelo de `novo.mjs` já vem pronto.", "erro", "LES-13");
      }
    }
    if (web) {
      const temE2e = ["e2e", "tests/e2e", "tests"].some((d) => fs.existsSync(path.join(raiz, web, d)) && fs.readdirSync(path.join(raiz, web, d)).some((n) => /\.(spec|e2e)\.[mc]?[jt]s$|\.mjs$/.test(n))) || fs.existsSync(path.join(raiz, web, "playwright.config.js"));
      if (!temE2e) f(web, "o site do sistema não tem teste de ponta a ponta (Playwright)", "Jornada crítica (criar, editar, apagar), PWA offline e acessibilidade rodando no navegador com a API de verdade: copie e2e/jornada.spec.js e playwright.config.js do sistema gerado por `novo.mjs` (veja docs/TESTES.md).", "erro", "LES-26");
    }
    if (!STACKS_API.includes(projeto.api)) {
      f(".les/projeto.json", `falta declarar a linguagem da API ("api": ${STACKS_API.map((x) => `"${x}"`).join(" | ")})`, "A escolha da linguagem é do dono, registrada em .les/projeto.json e num ADR. Cada linguagem segue o seu perfil (docs/PERFIS.md).", "aviso");
    }
    const raizHtml = arquivos.some((a) => a.ext === ".html" && !a.rel.includes("/") && !fs.existsSync(path.join(raiz, "package.json")));
    if (raizHtml && !web) f("index.html", "há uma página estática na raiz no lugar do site do sistema", como);
  } else if (projeto.tipo === "site-estatico") {
    const adr = path.join(raiz, "docs", "decisoes");
    const tem = fs.existsSync(adr) && fs.readdirSync(adr).some((n) => /estatic|simples|sem-backend/i.test(n) || /site est[aá]tico/i.test(fs.readFileSync(path.join(adr, n), "utf8")));
    if (!tem) f("docs/decisoes", "site estático sem ADR de exceção", "Escreva docs/decisoes/NNNN-site-estatico.md explicando por que este projeto não tem back-end.");
  }

  // LES-12: kit de componentes (só vale quando o projeto tem um kit: .les/config.json { "kit": "pasta" } ou src/ui)
  const kit = config.kit || (arquivos.some((a) => /(^|\/)src\/ui\//.test(a.rel)) ? "ui" : null);
  if (kit) {
    for (const a of arquivos) {
      if (!/\.(jsx|tsx)$/.test(a.rel) || ehTeste(a.rel) || new RegExp(`(^|/)${kit}/`).test(a.rel)) continue;
      const linhas = a.texto.split("\n");
      const linhaDe = (pos) => a.texto.slice(0, pos).split("\n").length;
      // lê o arquivo inteiro: <button\n  onClick=... também é elemento cru
      for (const m of a.texto.matchAll(/<(button|input|select|textarea|table|dialog)(?=[\s>/])/g)) {
        const n = linhaDe(m.index);
        if (linhas[n - 1].includes("les-ok")) continue;
        saida.push(violacao("LES-12", "erro", a.rel, n, `elemento <${m[1]}> cru na tela`, `Use o componente do kit (pasta ${kit}/). Se faltar, crie no kit, nunca na tela: assim o visual muda em um lugar só.`));
      }
      linhas.forEach((linha, i) => {
        if (linha.includes("les-ok") || !/style=\{\{/.test(linha)) return;
        saida.push(violacao("LES-12", "erro", a.rel, i + 1, "estilo escrito direto na tela (style={{...}})", "Use classe do kit/tokens. Estilo solto na tela é o que faz o visual ser refeito 200 vezes."));
      });
    }
  }
  return saida;
}
