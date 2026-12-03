// LES-09: o projeto carrega as regras. LES-10: existe um tokens.css quando há telas.
import fs from "node:fs";
import path from "node:path";
import { violacao } from "../nucleo.mjs";

export const id = "LES-09";
export const titulo = "AGENTS.md na raiz, CLAUDE.md apontando para ele, e tokens.css quando há telas";

export function conferir({ arquivos, raiz, config }) {
  const saida = [];
  const existe = (...p) => fs.existsSync(path.join(raiz, ...p));
  if (!existe("AGENTS.md")) saida.push(violacao(id, "erro", "AGENTS.md", 1, "falta o AGENTS.md na raiz", "Rode `node les/instalar.mjs` ou copie modelos/AGENTS-projeto.md: é ele que a IA lê antes de mexer em código."));
  else {
    const t = fs.readFileSync(path.join(raiz, "AGENTS.md"), "utf8");
    if (!/LES v3/i.test(t)) saida.push(violacao(id, "aviso", "AGENTS.md", 1, "AGENTS.md sem a marca \"LES v3\"", "Inclua a seção do LES v3 (modelos/AGENTS-projeto.md)."));
  }
  if (!existe("CLAUDE.md")) saida.push(violacao(id, "erro", "CLAUDE.md", 1, "falta o CLAUDE.md na raiz", "Crie com a linha `@AGENTS.md`: assim o Claude Code carrega o contrato inteiro."));
  else if (!/@AGENTS\.md/.test(fs.readFileSync(path.join(raiz, "CLAUDE.md"), "utf8"))) saida.push(violacao(id, "erro", "CLAUDE.md", 1, "CLAUDE.md não importa o AGENTS.md", "Adicione a linha `@AGENTS.md`."));
  // LES-28: o AGENTS.md cabe no contexto da IA (curto), tem as seções de que ela precisa e o negócio está em docs/NEGOCIO.md
  if (existe("AGENTS.md") && existe(".les", "projeto.json")) {
    const t = fs.readFileSync(path.join(raiz, "AGENTS.md"), "utf8");
    const linhas = t.split("\n").length;
    const como = "AGENTS.md curto e com as seções <negocio>, <regras_inviolaveis>, <fluxo>, <comandos> e <pronto_quando>; o resto vai para docs/ (veja docs/ENGENHARIA-DE-PROMPTS.md do LES).";
    if (linhas > 200) saida.push(violacao("LES-28", "erro", "AGENTS.md", 1, `AGENTS.md com ${linhas} linhas (máximo 200): enche o contexto da IA`, como));
    else if (linhas > 150) saida.push(violacao("LES-28", "aviso", "AGENTS.md", 1, `AGENTS.md com ${linhas} linhas (meta: até 150)`, como));
    const faltam = ["negocio", "regras_inviolaveis", "fluxo", "comandos", "pronto_quando"].filter((tag) => !t.includes(`<${tag}>`));
    if (faltam.length) saida.push(violacao("LES-28", "erro", "AGENTS.md", 1, `AGENTS.md sem as seções: ${faltam.map((x) => `<${x}>`).join(", ")}`, como));
    if (!existe("docs", "NEGOCIO.md")) saida.push(violacao("LES-28", "erro", "docs/NEGOCIO.md", 1, "falta docs/NEGOCIO.md (regras de negócio para a IA)", "Copie modelos/NEGOCIO-projeto.md e preencha: vocabulário, estados e regras com valores reais, o que nunca pode acontecer."));
  }
  if (!existe("docs", "decisoes")) saida.push(violacao(id, "aviso", "docs/decisoes", 1, "sem pasta de decisões (ADR)", "Registre cada decisão estrutural em docs/decisoes/NNNN-assunto.md."));

  const temTela = arquivos.some((a) => /\.(jsx|tsx|html)$/.test(a.rel) || (a.ext === ".css" && !/tokens/.test(a.rel)));
  const temTokens = config.tokens ? existe(config.tokens) : arquivos.some((a) => /(^|\/)tokens(\.[\w-]+)?\.css$/.test(a.rel));
  if (temTela && !temTokens) saida.push(violacao("LES-10", "erro", "tokens.css", 1, "há telas, mas não há tokens.css", "Copie modelos/tokens.css para a pasta de estilos e use só var(--token) (veja docs/TOKENS.md)."));
  return saida;
}
