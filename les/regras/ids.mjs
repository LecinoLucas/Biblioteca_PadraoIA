// LES-06: registros novos com UUID v7 gerado pela aplicação (não cuid, nem UUID v4 do banco).
import { violacao } from "../nucleo.mjs";

export const id = "LES-06";
export const titulo = "Id novo é UUID v7 gerado pela aplicação (sem cuid() nem uuid() v4 no schema)";
const COMO = "Gere o id com uuidv7() no código (extensão do Prisma ou serviço) e tire o @default(cuid()/uuid()). Tabelas antigas ficam na base.";

export function conferir({ arquivos }) {
  const saida = [];
  for (const a of arquivos) {
    if (a.ext === ".prisma") {
      a.texto.split("\n").forEach((l, i) => {
        if (/@default\(\s*(cuid|uuid)\(\s*\d*\s*\)\s*\)/.test(l) && !l.includes("les-ok")) saida.push(violacao(id, "erro", a.rel, i + 1, `id padrão do Prisma: ${l.trim().slice(0, 60)}`, COMO));
      });
    } else if (a.ext === ".py" && !/(^|\/)(tests?|migrations|alembic)\//.test(a.rel)) {
      a.texto.split("\n").forEach((l, i) => {
        if (/(default|default_factory|server_default)\s*=\s*(?:uuid\.)?uuid4\b|primary_key\s*=\s*True.*uuid4/.test(l) && !l.includes("les-ok")) saida.push(violacao(id, "erro", a.rel, i + 1, "id gerado com uuid4", "Gere o id com UUID v7 (uuid.uuid7() no Python 3.14+, ou o pacote uuid-utils) na aplicação."));
      });
    } else if (a.ext === ".sql" && /migrations?\//.test(a.rel)) {
      a.texto.split("\n").forEach((l, i) => {
        if (/gen_random_uuid\(\)/.test(l) && /default/i.test(l) && /\bid\b/i.test(l)) saida.push(violacao(id, "aviso", a.rel, i + 1, "id com UUID v4 do banco", COMO));
      });
    }
  }
  return saida;
}
