#!/usr/bin/env node
// Instala o kit de tour (driver.js + tour.js + tour.css) em um sistema:
//   node les/instalar-tour.mjs <pasta-do-site> [--modulo src/tour] [--sem-react] [--bundler] [--adr docs/decisoes/NNNN-tour-guiado.md]
// <pasta-do-site> é a pasta que tem o `public/` (frontend do sistema, ou a raiz do site estático).
// Não sobrescreve nada que já exista. Para site estático sem build, use --modulo public (o tour.js vai para a raiz pública).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const KIT = path.join(AQUI, "..", "modelos", "tour");

export function instalarTour(destino, { modulo = "src/tour", react = true, adr = null, bundler = false } = {}) {
  const criados = [];
  const pulados = [];
  const copiar = (origem, rel) => {
    const alvo = path.join(destino, rel);
    if (fs.existsSync(alvo)) return pulados.push(rel);
    fs.mkdirSync(path.dirname(alvo), { recursive: true });
    fs.copyFileSync(origem, alvo);
    criados.push(rel);
  };
  // bundler: o Vite empacota os arquivos (import "...?url" → /assets/ com hash). Para servidor que só entrega /assets/.
  const pastaVendor = bundler ? `${modulo}/vendor` : "public/vendor/driver.js";
  for (const f of fs.readdirSync(path.join(KIT, "vendor", "driver.js"))) copiar(path.join(KIT, "vendor", "driver.js", f), `${pastaVendor}/${f}`);
  copiar(path.join(KIT, "tour.css"), bundler ? `${modulo}/tour.css` : "public/tour/tour.css");
  copiar(path.join(KIT, "tour.js"), `${modulo}/tour.js`);
  copiar(path.join(KIT, "tour.passos.exemplo.js"), `${modulo}/tour.passos.js`);
  if (react) copiar(path.join(KIT, "BotaoTour.jsx"), `${modulo}/BotaoTour.jsx`);
  // driver.js é arquivo minificado de terceiros: fica fora do verificador (régua de tamanho, cores).
  // (o LES roda na raiz do repositório: procura o .les/config.json na pasta e nas duas de cima)
  let raizLes = destino;
  for (let i = 0; i < 3 && !fs.existsSync(path.join(raizLes, ".les", "config.json")); i++) raizLes = path.dirname(raizLes);
  const cfg = path.join(raizLes, ".les", "config.json");
  if (fs.existsSync(cfg)) {
    const ignorado = path.relative(raizLes, path.join(destino, bundler ? pastaVendor : "public/vendor")).split(path.sep).join("/");
    const dados = JSON.parse(fs.readFileSync(cfg, "utf8"));
    dados.ignorar = Array.isArray(dados.ignorar) ? dados.ignorar : [];
    if (!dados.ignorar.includes(ignorado)) {
      dados.ignorar.push(ignorado);
      fs.writeFileSync(cfg, `${JSON.stringify(dados, null, 2)}\n`);
      criados.push(`.les/config.json (ignorar ${ignorado})`);
    }
  }
  if (adr) {
    const alvo = path.join(destino, adr);
    if (fs.existsSync(alvo)) pulados.push(adr);
    else {
      const numero = path.basename(adr).split("-")[0].replace(/^0*/, "") || "?";
      fs.mkdirSync(path.dirname(alvo), { recursive: true });
      fs.writeFileSync(alvo, fs.readFileSync(path.join(KIT, "ADR-tour.md"), "utf8").replace("{{NUMERO}}", numero.padStart(4, "0")).replace("{{OFFLINE}}", "(preencher)"));
      criados.push(adr);
    }
  }
  return { criados, pulados };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2);
  const pegar = (nome) => { const i = args.indexOf(nome); return i >= 0 ? args.splice(i, 2)[1] : null; };
  const modulo = pegar("--modulo") || "src/tour";
  const adr = pegar("--adr");
  const iB = args.indexOf("--bundler");
  const bundler = iB >= 0;
  if (iB >= 0) args.splice(iB, 1);
  const iR = args.indexOf("--sem-react");
  const react = iR < 0;
  if (iR >= 0) args.splice(iR, 1);
  const destino = path.resolve(args[0] || process.cwd());
  if (!fs.existsSync(destino)) { console.error(`Pasta não existe: ${destino}`); process.exit(1); }
  const r = instalarTour(destino, { modulo, react, adr, bundler });
  console.log(`Kit de tour instalado em ${destino}\n  criados: ${r.criados.length}${r.criados.length ? `\n    ${r.criados.join("\n    ")}` : ""}\n  já existiam (mantidos): ${r.pulados.length}`);
  console.log("Próximo passo: marque os elementos com data-tour=\"nome\", escreva os passos em tour.passos.js e registre o ADR (docs/TOUR.md).");
}
