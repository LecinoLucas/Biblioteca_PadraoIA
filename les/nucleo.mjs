// Núcleo do LES v3: lê o projeto, aplica as regras e compara com a base (violações antigas que não podem crescer).
// Sem dependências: só o Node.js 20+.
import fs from "node:fs";
import path from "node:path";

export const EXTENSOES = new Set([".js", ".jsx", ".mjs", ".cjs", ".ts", ".tsx", ".css", ".html", ".prisma", ".sql", ".py"]);
const ARQUIVOS_DE_DEPENDENCIA = new Set(["package.json", "requirements.txt", "pyproject.toml"]);
const PASTAS_IGNORADAS = new Set(["node_modules", "__pycache__", ".venv", "venv", ".pytest_cache", ".ruff_cache", ".git", "dist", "build", "coverage", "generated", ".next", ".turbo", "legado", "playwright-report", "test-results"]);

export const ehTeste = (rel) => /(^|\/)(tests?|__tests__|e2e)\/|\.(test|spec|e2e)\.[mc]?[jt]sx?$|(^|\/)test_[^/]+\.py$|_test\.py$|(^|\/)conftest\.py$/.test(rel);

export function lerConfig(raiz) {
  const padrao = { pastas: null, ignorar: [], permitirCores: [], tokens: null };
  try {
    return { ...padrao, ...JSON.parse(fs.readFileSync(path.join(raiz, ".les", "config.json"), "utf8")) };
  } catch {
    return padrao;
  }
}

export function listarArquivos(raiz, config, somente = null) {
  const lista = [];
  const ignorar = (config.ignorar || []).map((p) => p.replace(/\/$/, ""));
  const entra = (rel) => rel !== "les" && !rel.startsWith("les/") && !ignorar.some((p) => rel === p || rel.startsWith(`${p}/`));
  const visita = (dir) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      if (e.name.startsWith(".") && e.name !== ".github") continue;
      const abs = path.join(dir, e.name);
      const rel = path.relative(raiz, abs).split(path.sep).join("/");
      if (e.isDirectory()) {
        if (!PASTAS_IGNORADAS.has(e.name) && entra(rel)) visita(abs);
      } else if ((EXTENSOES.has(path.extname(e.name)) || ARQUIVOS_DE_DEPENDENCIA.has(e.name)) && !/\.min\./.test(e.name) && entra(rel)) {
        lista.push(arquivo(raiz, rel));
      }
    }
  };
  if (somente) {
    for (const rel of somente) {
      const limpo = path.relative(raiz, path.resolve(raiz, rel)).split(path.sep).join("/");
      if (!limpo.startsWith("..") && fs.existsSync(path.join(raiz, limpo)) && (EXTENSOES.has(path.extname(limpo)) || ARQUIVOS_DE_DEPENDENCIA.has(path.basename(limpo))) && entra(limpo) && !limpo.split("/").some((p) => PASTAS_IGNORADAS.has(p))) {
        lista.push(arquivo(raiz, limpo));
      }
    }
  } else {
    visita(raiz);
  }
  return lista;
}

function arquivo(raiz, rel) {
  let texto;
  return {
    rel,
    abs: path.join(raiz, rel),
    ext: path.extname(rel),
    get texto() {
      texto ??= fs.readFileSync(path.join(raiz, rel), "utf8");
      return texto;
    },
  };
}

/** Violação: { regra, nivel: "erro" | "aviso", arquivo, linha, mensagem, como }. */
export const violacao = (regra, nivel, arq, linha, mensagem, como) => ({ regra, nivel, arquivo: arq, linha, mensagem, como });

export function lerBase(raiz) {
  try {
    return JSON.parse(fs.readFileSync(path.join(raiz, ".les", "base.json"), "utf8"));
  } catch {
    return {};
  }
}

const chave = (v) => `${v.regra}|${v.arquivo}`;

export function contarErros(violacoes) {
  const contagem = {};
  for (const v of violacoes) if (v.nivel === "erro") contagem[chave(v)] = (contagem[chave(v)] || 0) + 1;
  return contagem;
}

/** Erros acima do que a base permite (a base só guarda o que já existia: não pode crescer). */
export function novosErros(violacoes, base) {
  const usados = {};
  const novos = [];
  for (const v of violacoes) {
    if (v.nivel !== "erro") continue;
    const k = chave(v);
    usados[k] = (usados[k] || 0) + 1;
    if (usados[k] > (base[k] || 0)) novos.push(v);
  }
  return novos;
}

export function gravarBase(raiz, violacoes, { permitirAumento = false } = {}) {
  const atual = lerBase(raiz);
  const nova = contarErros(violacoes);
  const cresceu = Object.entries(nova).filter(([k, n]) => n > (atual[k] || 0));
  if (cresceu.length && Object.keys(atual).length && !permitirAumento) {
    return { ok: false, cresceu: cresceu.map(([k]) => k) };
  }
  fs.mkdirSync(path.join(raiz, ".les"), { recursive: true });
  fs.writeFileSync(path.join(raiz, ".les", "base.json"), `${JSON.stringify(nova, Object.keys(nova).sort(), 2)}\n`);
  return { ok: true, total: Object.keys(nova).length };
}

/**
 * Dica de correção: a IA corrige exatamente o que a mensagem manda, então ela mostra o motivo, o errado e o certo,
 * e aponta onde copiar o jeito certo (no sistema gerado por `novo.mjs`).
 */
export function dica({ motivo, errado, certo, copie, extra, conferir }) {
  const linhas = [];
  if (motivo) linhas.push(`Por quê: ${motivo}`);
  if (errado) linhas.push(`Errado:\n${indentar(errado)}`);
  if (certo) linhas.push(`Certo:\n${indentar(certo)}`);
  if (copie) linhas.push(`Copie o jeito de: ${copie}`);
  if (extra) linhas.push(extra);
  linhas.push(`Conferir: ${conferir || "node les/les-check.mjs"}`);
  return linhas.join("\n");
}
const indentar = (t) => t.split("\n").map((l) => `    ${l}`).join("\n");
