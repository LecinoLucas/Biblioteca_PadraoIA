// LES-02: um módulo não usa o interior de outro (só o index.js dele). LES-03: a rota não fala com o repositório.
import path from "node:path";
import { ehTeste, violacao } from "../nucleo.mjs";

export const id = "LES-02";
export const titulo = "Módulos só conversam pelo index.js; rota → serviço → repositório";
const IMPORTS = /(?:from\s*|import\s*\(\s*|require\s*\(\s*)["'](\.{1,2}\/[^"']+)["']/g;
const MODULO = /(^|\/)(?:src\/)?modul(?:e|o)s\/([^/]+)\//;

export function conferir({ arquivos, config }) {
  const comuns = new Set(config.modulosComuns || ["shared", "comum", "common"]); // núcleo compartilhado: todos podem usar
  const saida = [];
  for (const a of arquivos) {
    if (![".js", ".jsx", ".mjs", ".ts", ".tsx"].includes(a.ext) || ehTeste(a.rel)) continue;
    const dono = MODULO.exec(a.rel)?.[2];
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
