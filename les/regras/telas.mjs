// LES-28: telas só com classes de TOKEN (nada de cor da paleta do Tailwind), sem tamanho de texto solto e sem espaçamento fora da escala.
import { dica, ehTeste, violacao } from "../nucleo.mjs";

export const id = "LES-28";
export const titulo = "Telas só com classes de token: sem cor da paleta (rose-500…), sem text-[Npx], sem espaçamento em px solto";

const PALETA = "slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose";
const COR_PALETA = new RegExp(`(?<![\\w-])(?:bg|text|border|ring|from|to|via|divide|outline|fill|stroke|accent|caret|decoration|shadow)-(?:${PALETA})-\\d{2,3}(?![\\w-])`, "g");
const TEXTO_SOLTO = /(?<![\w-])text-\[\d+(?:\.\d+)?(?:px|rem)\]/g;
const ESPACO_SOLTO = /(?<![\w-])-?(?:p|px|py|pt|pb|pl|pr|m|mx|my|mt|mb|ml|mr|gap|gap-x|gap-y|space-x|space-y)-\[[\d.]+(?:px|rem)\]/g;

const COMO_COR = dica({
  motivo: "cor da paleta (rose-500, amber-300…) ignora o tema claro/escuro e faz cada tela ter um vermelho diferente.",
  errado: 'className="bg-rose-500/10 text-rose-300"',
  certo: 'className="bg-danger-bg text-danger"   (tons semânticos: ok, warn, danger, info; neutros: surface, fg, muted)',
  copie: "src/tokens.css (onde as cores moram) e src/ui/ (Badge, Button)",
  extra: "Faltou um tom? Crie o token no tokens.css, nunca a cor na tela. Exceção pontual: comentário les-ok na linha.",
});
const COMO_TEXTO = dica({
  motivo: "tamanho de texto solto cria dezenas de tamanhos e letra pequena demais (o mínimo legível é 13px).",
  errado: 'className="text-[10px]"',
  certo: 'className="text-xs"  (ou text-sm, text-base: a escala do Tailwind)',
});
const COMO_ESPACO = dica({
  motivo: "espaço em px solto quebra o ritmo da tela; use a escala (p-2, p-3, gap-4…).",
  errado: 'className="px-[13px] gap-[7px]"',
  certo: 'className="px-3 gap-2"',
});

export function conferir({ arquivos }) {
  const saida = [];
  for (const a of arquivos) {
    if (!/\.(jsx|tsx|js|ts)$/.test(a.ext) || ehTeste(a.rel) || /\.config\.[mc]?[jt]s$/.test(a.rel)) continue;
    if (!/\.(jsx|tsx)$/.test(a.rel) && !/(^|\/)([\w-]+-)?(public|web|frontend|client)\/|(^|\/)src\/(components|pages|ui)\//.test(a.rel)) continue;
    a.texto.split("\n").forEach((linha, i) => {
      if (linha.includes("les-ok")) return;
      for (const [re, como, msg] of [[COR_PALETA, COMO_COR, "cor da paleta"], [TEXTO_SOLTO, COMO_TEXTO, "tamanho de texto solto"], [ESPACO_SOLTO, COMO_ESPACO, "espaçamento solto"]]) {
        for (const m of linha.matchAll(re)) saida.push(violacao(id, "erro", a.rel, i + 1, `${msg}: ${m[0]}`, como));
      }
    });
  }
  return saida;
}
