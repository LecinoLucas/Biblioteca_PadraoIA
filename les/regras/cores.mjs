// LES-04: nenhuma cor escrita direto nas telas; só var(--token) do tokens.css.
import { dica, ehTeste, violacao } from "../nucleo.mjs";

export const id = "LES-04";
export const titulo = "Cor só por token (var(--token)); nada de #hex, rgb() ou hsl() nas telas";
const COMO = dica({
  motivo: "cor escrita na tela obriga a refazer o visual em 200 lugares e quebra o tema claro/escuro.",
  errado: "color: #d1a238;   background: rgba(0, 0, 0, .5);",
  certo: "color: var(--brand-solid);   background: var(--scrim);",
  copie: "src/ui/componentes.css (só var(--token)) e src/tokens.css (onde as cores moram)",
  extra: "Faltou um token? Crie no tokens.css, nunca na tela. Exceção pontual: comentário les-ok na linha.",
});
const COR = /(?<![&\w-])#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6})\b(?![\w-])|(?<=[:"'(,]\s*)#[0-9a-fA-F]{3,4}\b(?![\w-])|\b(?:rgba?|hsla?|oklch|oklab|lab|lch)\(\s*[\d.]/;
const TEXTOS_COM_COR = /^\s*(?:\/\/|\/\*|\*|<!--)/;

export function conferir({ arquivos, config }) {
  const saida = [];
  const livres = new Set(config.permitirCores || []);
  for (const a of arquivos) {
    if (![".css", ".jsx", ".tsx", ".js", ".ts", ".html"].includes(a.ext)) continue;
    if (/(^|\/)tokens(\.[\w-]+)?\.css$/.test(a.rel) || livres.has(a.rel) || ehTeste(a.rel) || /\.config\.[mc]?[jt]s$/.test(a.rel)) continue; // configs (vite, tailwind) guardam cor literal do manifesto
    // só telas e estilos: scripts de servidor e configs não desenham cor
    if (a.ext !== ".css" && a.ext !== ".html" && !/\.(jsx|tsx)$/.test(a.rel) && !/(^|\/)([\w-]+-)?(public|web|frontend|client)\/|(^|\/)src\/(components|pages|ui)\//.test(a.rel)) continue;
    a.texto.split("\n").forEach((linha, i) => {
      if (TEXTOS_COM_COR.test(linha) || linha.includes("les-ok")) return;
      const m = COR.exec(linha.replace(/(?:href|to|src)=["']#[\w-]*["']/g, ""));
      if (m) saida.push(violacao(id, "erro", a.rel, i + 1, `cor escrita direto: ${m[0].slice(0, 20)}`, COMO));
    });
  }
  return saida;
}
