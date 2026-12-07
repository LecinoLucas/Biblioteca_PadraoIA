// LES-28: telas só com classes de TOKEN (nada de cor da paleta do Tailwind), sem tamanho de texto solto e sem espaçamento fora da escala.
import { dica, ehTeste, violacao } from "../nucleo.mjs";

export const id = "LES-28";
export const titulo = "Telas só com classes de token (sem cor da paleta, sem text-[Npx], sem espaço solto) e com dica: botão só de ícone tem nome, campo tem rótulo";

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

const COMO_ICONE = dica({
  motivo: "botão só com ícone sem nome não diz o que faz: ninguém aprende o painel adivinhando.",
  errado: "<IconButton icon={Trash2} onClick={apagar} />",
  certo: '<IconButton label="Excluir cliente" icon={Trash2} onClick={apagar} />   (o label vira a dica ao passar o mouse)',
  copie: "src/ui/IconButton.jsx",
});
const COMO_CAMPO = dica({
  motivo: "campo sem rótulo (e sem dica) deixa a pessoa sem saber o que digitar; leitor de tela também não anuncia o campo.",
  errado: "<Input value={nome} onChange={...} />",
  certo: '<Field label="Nome" hint="Como aparece na lista."><Input value={nome} onChange={...} /></Field>   (busca solta: use aria-label)',
  copie: "src/ui/Field.jsx",
});

/** Lê a tag JSX inteira a partir de "<Nome": respeita chaves e aspas, então atributos em várias linhas e arrow functions não enganam. */
function lerTag(texto, inicio) {
  let i = inicio;
  let chaves = 0;
  let aspas = "";
  for (; i < texto.length; i += 1) {
    const c = texto[i];
    if (aspas) {
      if (c === aspas) aspas = "";
    } else if (chaves === 0 && (c === '"' || c === "'")) aspas = c;
    else if (c === "{") chaves += 1;
    else if (c === "}") chaves -= 1;
    else if (c === ">" && chaves === 0 && texto[i - 1] !== "=") return texto.slice(inicio, i + 1);
  }
  return texto.slice(inicio);
}
const linhaDe = (texto, pos) => texto.slice(0, pos).split("\n").length;

function conferirDicas(a, saida) {
  const linhas = a.texto.split("\n");
  for (const m of a.texto.matchAll(/<IconButton(?=[\s/>])/g)) {
    const n = linhaDe(a.texto, m.index);
    if (linhas[n - 1].includes("les-ok")) continue;
    if (!/\blabel=/.test(lerTag(a.texto, m.index))) saida.push(violacao("LES-29", "erro", a.rel, n, "botão só com ícone sem label (a dica)", COMO_ICONE));
  }
  for (const m of a.texto.matchAll(/<(Input|Select|Textarea)(?=[\s/>])/g)) {
    const n = linhaDe(a.texto, m.index);
    if (linhas[n - 1].includes("les-ok")) continue;
    const antes = a.texto.slice(0, m.index);
    const dentroDeField = (antes.match(/<Field(?=[\s>])/g) || []).length > (antes.match(/<\/Field>/g) || []).length;
    if (dentroDeField) continue;
    if (!/\b(aria-label|aria-labelledby|id)=/.test(lerTag(a.texto, m.index))) saida.push(violacao("LES-29", "erro", a.rel, n, `<${m[1]}> sem rótulo (use <Field label=...> ou aria-label)`, COMO_CAMPO));
  }
}

export function conferir({ arquivos }) {
  const saida = [];
  for (const a of arquivos) {
    if (!/\.(jsx|tsx|js|ts)$/.test(a.ext) || ehTeste(a.rel) || /\.config\.[mc]?[jt]s$/.test(a.rel)) continue;
    if (!/\.(jsx|tsx)$/.test(a.rel) && !/(^|\/)([\w-]+-)?(public|web|frontend|client)\/|(^|\/)src\/(components|pages|ui)\//.test(a.rel)) continue;
    if (/\.(jsx|tsx)$/.test(a.rel) && !/(^|\/)ui\//.test(a.rel)) conferirDicas(a, saida);
    a.texto.split("\n").forEach((linha, i) => {
      if (linha.includes("les-ok")) return;
      for (const [re, como, msg] of [[COR_PALETA, COMO_COR, "cor da paleta"], [TEXTO_SOLTO, COMO_TEXTO, "tamanho de texto solto"], [ESPACO_SOLTO, COMO_ESPACO, "espaçamento solto"]]) {
        for (const m of linha.matchAll(re)) saida.push(violacao(id, "erro", a.rel, i + 1, `${msg}: ${m[0]}`, como));
      }
    });
  }
  return saida;
}
