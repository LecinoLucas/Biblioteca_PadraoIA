// LES-07: nenhum segredo no repositório.
import { ehTeste, violacao } from "../nucleo.mjs";

export const id = "LES-07";
export const titulo = "Nenhum segredo (senha, token, chave) escrito no código";
const COMO = "Tire do código, gire o segredo (ele já vazou para o histórico) e leia de variável de ambiente. Quem gera e cola o segredo é o dono, direto no servidor.";
const PADROES = [
  [/AKIA[0-9A-Z]{16}/, "chave da AWS"],
  [/-----BEGIN (?:RSA |EC |OPENSSH |DSA )?PRIVATE KEY-----/, "chave privada"],
  [/\bgh[pousr]_[A-Za-z0-9]{30,}/, "token do GitHub"],
  [/\bsk-[A-Za-z0-9_-]{24,}/, "chave de API (sk-...)"],
  [/\bxox[baprs]-[A-Za-z0-9-]{20,}/, "token do Slack"],
  [/(?:password|senha|secret|token|api_?key)["']?\s*[:=]\s*["'](?!\s*(?:process|\$\{|<|x{3}|\*{3}|change|troque|exemplo|example|seu|sua|your)[^"']*|[^"']*(?:test|dummy|fake|exemplo|example|carga|changeme|placeholder|0123456789|abcdef|segredo-do))[A-Za-z0-9+/_=.-]{16,}["']/i, "segredo escrito no código"],
];

export function conferir({ arquivos }) {
  const saida = [];
  for (const a of arquivos) {
    if (ehTeste(a.rel) || /\.example|exemplo/i.test(a.rel)) continue;
    a.texto.split("\n").forEach((linha, i) => {
      if (linha.includes("les-ok")) return;
      for (const [re, nome] of PADROES) if (re.test(linha)) { saida.push(violacao(id, "erro", a.rel, i + 1, nome, COMO)); break; }
    });
  }
  return saida;
}
