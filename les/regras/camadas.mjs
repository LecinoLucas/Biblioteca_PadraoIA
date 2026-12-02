// LES-02: um módulo não usa o interior de outro (só o index.js dele). LES-03: a rota não fala com o repositório.
import path from "node:path";
import { ehTeste, violacao } from "../nucleo.mjs";

export const id = "LES-02";
export const titulo = "Módulos só conversam pelo index.js; rota → serviço → repositório";
const IMPORTS = /(?:from\s*|import\s*\(\s*|require\s*\(\s*)["'](\.{1,2}\/[^"']+)["']/g;
const MODULO = /(^|\/)(?:src\/|app\/)?modul(?:e|o)s\/([^/]+)\//;
const IMPORT_PY = /^\s*(?:from\s+(\.*)([\w.]*)\s+import\s+([\w, ]+)|import\s+([\w.]+))/;

export function conferir({ arquivos, config }) {
  const comuns = new Set(config.modulosComuns || ["shared", "comum", "common"]); // núcleo compartilhado: todos podem usar
  const saida = [];
  for (const a of arquivos) {
    if (![".js", ".jsx", ".mjs", ".ts", ".tsx", ".py"].includes(a.ext) || ehTeste(a.rel)) continue;
    const dono = MODULO.exec(a.rel)?.[2];
    if (a.ext === ".py") { saida.push(...conferirPython(a, dono, comuns)); continue; }
    const linhas = a.texto.split("\n");
    linhas.forEach((texto, i) => {
      for (const m of texto.matchAll(IMPORTS)) {
        const alvo = path.posix.normalize(path.posix.join(path.posix.dirname(a.rel), m[1]));
        const outro = MODULO.exec(alvo)?.[2];
        if (dono && outro && outro !== dono && !comuns.has(outro)) {
          const resto = alvo.slice(alvo.indexOf(`/${outro}/`) + outro.length + 2);
          if (resto && !/^index(\.[mc]?[jt]sx?)?$/.test(resto)) {
            saida.push(violacao(id, "erro", a.rel, i + 1, `usa o interior do módulo "${outro}" (${m[1]})`, `Importe só "${outro}/index.js" (ou o serviço dele). Banco e regras de outro módulo não se acessam direto.`));
          }
        }
        if (/\.routes?\.[mc]?[jt]sx?$/.test(a.rel) && /\.repository(\.[mc]?[jt]sx?)?$/.test(m[1])) {
          saida.push(violacao("LES-03", "erro", a.rel, i + 1, "a rota importa o repositório direto", "A rota só recebe e responde: chame o serviço, e o serviço chama o repositório."));
        }
      }
    });
  }
  return saida;
}

// Python: o módulo é a pasta modules/<nome>/; a porta de entrada é o __init__.py (from app.modules.b import X).
function conferirPython(a, dono, comuns) {
  const saida = [];
  const ehRota = /(^|\/)(routes?|routers?)\.py$|_(routes?|router)\.py$/.test(a.rel);
  a.texto.split("\n").forEach((texto, i) => {
    const m = IMPORT_PY.exec(texto);
    if (!m) return;
    const pontos = m[1] || "";
    const modulo = m[2] || m[4] || "";
    const importados = (m[3] || "").split(",").map((x) => x.trim());
    let caminho = modulo;
    if (pontos) {
      // import relativo: sobe (pontos-1) pastas a partir da pasta do arquivo
      const base = a.rel.split("/").slice(0, -1);
      const sobe = base.slice(0, Math.max(0, base.length - (pontos.length - 1)));
      caminho = [...sobe, ...modulo.split(".").filter(Boolean)].join(".");
    }
    const partes = caminho.split(".");
    const idx = partes.findIndex((p) => p === "modules" || p === "modulos");
    const outro = idx >= 0 ? partes[idx + 1] : null;
    if (dono && outro && outro !== dono && !comuns.has(outro) && partes.length > idx + 2) {
      saida.push(violacao(id, "erro", a.rel, i + 1, `usa o interior do módulo "${outro}" (${caminho})`, `Importe só o pacote "${outro}" (o __init__.py dele). Banco e regras de outro módulo não se acessam direto.`));
    }
    if (ehRota && (/(^|\.)repository$/.test(modulo) || importados.some((x) => /repository/i.test(x)) && /repository/.test(modulo + m[3]))) {
      saida.push(violacao("LES-03", "erro", a.rel, i + 1, "a rota importa o repositório direto", "A rota só recebe e responde: chame o serviço, e o serviço chama o repositório."));
    }
  });
  return saida;
}
