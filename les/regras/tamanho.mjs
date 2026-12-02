// LES-01: arquivo pequeno. Mais de 500 linhas é erro; a partir de 300 é aviso.
import { dica, ehTeste, violacao } from "../nucleo.mjs";

export const id = "LES-01";
export const titulo = "Arquivo com no máximo 500 linhas (aviso a partir de 300)";
const COMO = dica({
  motivo: "arquivo grande mistura responsabilidades, fica difícil de testar e de mudar sem quebrar outra coisa.",
  errado: "routes.js com 600 linhas: validação + regra de negócio + banco juntos",
  certo: "itens.routes.js (só HTTP) + itens.service.js (regra) + itens.repository.js (banco), cada um pequeno",
  copie: "modules/itens/ (API) ou src/paginas/Itens.jsx + src/ui/ (site)",
  extra: "Não adianta enxugar linhas nem juntar código na mesma linha: divida por responsabilidade.",
});

export function conferir({ arquivos }) {
  const saida = [];
  for (const a of arquivos) {
    // SQL, schema, teste (lista de casos) e código gerado não entram na conta
    if (a.ext === ".sql" || a.ext === ".prisma" || ehTeste(a.rel) || /(^|\/)(generated|spike)\/|\.d\.ts$/.test(a.rel)) continue;
    const linhas = a.texto.split("\n").length;
    if (linhas > 500) saida.push(violacao(id, "erro", a.rel, 1, `${linhas} linhas (máximo 500)`, COMO));
    else if (linhas > 300) saida.push(violacao(id, "aviso", a.rel, 1, `${linhas} linhas (meta: menos de 300)`, COMO));
  }
  return saida;
}
