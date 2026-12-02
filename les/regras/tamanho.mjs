// LES-01: arquivo pequeno. Mais de 500 linhas é erro; a partir de 300 é aviso.
import { ehTeste, violacao } from "../nucleo.mjs";

export const id = "LES-01";
export const titulo = "Arquivo com no máximo 500 linhas (aviso a partir de 300)";
const COMO = "Quebre por responsabilidade (rota / serviço / repositório, ou um componente por arquivo). Não adianta enxugar linhas: divida.";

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
