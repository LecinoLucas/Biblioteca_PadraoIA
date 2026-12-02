// LES-05: resposta de erro no formato único { success: false, message }.
import { ehTeste, violacao } from "../nucleo.mjs";

export const id = "LES-05";
export const titulo = "Erro da API sempre como { success: false, message } (500 com requestId)";
const COMO = 'Responda { success: false, message: "Texto em português para o usuário." } (veja docs/CONTRATO_API.md). Nada de { error: ... } sozinho.';
const ERRO = /\.status\(\s*([45]\d\d)\s*\)\s*\.(?:json|send)\(\s*(\{[^;]*?\})\s*\)/;

export function conferir({ arquivos }) {
  const saida = [];
  for (const a of arquivos) {
    if (a.ext === ".py" && !ehTeste(a.rel)) { saida.push(...conferirPython(a)); continue; }
    if (![".js", ".mjs", ".ts"].includes(a.ext) || ehTeste(a.rel) || /(^|\/)(scripts|migrations|prisma)\//.test(a.rel)) continue;
    // junta o objeto quando ele ocupa várias linhas (até 6)
    const linhas = a.texto.split("\n");
    for (let i = 0; i < linhas.length; i += 1) {
      if (!/\.status\(\s*[45]\d\d\s*\)/.test(linhas[i])) continue;
      const trecho = linhas.slice(i, i + 6).join(" ");
      const m = ERRO.exec(trecho);
      if (!m) continue;
      const corpo = m[2];
      const ok = /success\s*:\s*false/.test(corpo) && /\bmessage\b/.test(corpo);
      const raso = !/^\{\s*(\.\.\.|[\w]+\s*\()/.test(corpo); // { ...spread } e chamadas são ignoradas
      if (!ok && raso) saida.push(violacao(id, "erro", a.rel, i + 1, `resposta ${m[1]} fora do formato ({ success: false, message })`, COMO));
    }
  }
  return saida;
}

// FastAPI/Starlette: JSONResponse(status_code=4xx/5xx, content={...}) precisa de success e message.
function conferirPython(a) {
  const saida = [];
  const linhas = a.texto.split("\n");
  for (let i = 0; i < linhas.length; i += 1) {
    if (!/JSONResponse\(/.test(linhas[i])) continue;
    const trecho = linhas.slice(i, i + 8).join(" ").split("JSONResponse(").slice(0, 2).join("JSONResponse(").trim(); // só esta chamada
    if (!/status_code\s*=\s*[45]\d\d/.test(trecho)) continue;
    if (!(/["']success["']\s*:\s*False/.test(trecho) && /["']message["']/.test(trecho))) {
      saida.push(violacao(id, "erro", a.rel, i + 1, "resposta de erro fora do formato (success: False, message)", COMO));
    }
  }
  return saida;
}
