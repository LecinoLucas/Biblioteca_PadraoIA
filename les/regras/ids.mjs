// LES-06: registros novos com UUID v7 gerado pela aplicação (não cuid, nem UUID v4 do banco).
import { dica, violacao } from "../nucleo.mjs";

export const id = "LES-06";
export const titulo = "Id novo é UUID v7 gerado pela aplicação (sem cuid() nem uuid() v4 no schema)";
const COMO = dica({
  motivo: "UUID v7 é ordenável (índice rápido), não revela volume e permite mudar de servidor sem conflito.",
  errado: "id String @id @default(cuid())      // ou uuid4() no Python",
  certo: "id String @id      // o código gera: uuidv7()  (Python: uuid_utils.uuid7())",
  copie: "modules/shared/uuidv7.js (Node) ou app/modules/itens/repository.py (Python)",
  extra: "Tabelas antigas ficam na base e não precisam migrar.",
});

export function conferir({ arquivos }) {
  const saida = [];
  for (const a of arquivos) {
    if (a.ext === ".prisma") {
      a.texto.split("\n").forEach((l, i) => {
        if (/@default\(\s*(cuid|uuid)\(\s*\d*\s*\)\s*\)/.test(l) && !l.includes("les-ok")) saida.push(violacao(id, "erro", a.rel, i + 1, `id padrão do Prisma: ${l.trim().slice(0, 60)}`, COMO));
      });
    } else if (a.ext === ".py" && !/(^|\/)(tests?|migrations|alembic)\//.test(a.rel)) {
      a.texto.split("\n").forEach((l, i) => {
        if (/(default|default_factory|server_default)\s*=\s*(?:uuid\.)?uuid4\b|primary_key\s*=\s*True.*uuid4/.test(l) && !l.includes("les-ok")) saida.push(violacao(id, "erro", a.rel, i + 1, "id gerado com uuid4", dica({ motivo: "UUID v7 é ordenável (índice rápido) e não revela volume.", errado: "default=uuid4", certo: "str(uuid_utils.uuid7())  # gerado no repositório", copie: "app/modules/itens/repository.py" })));
      });
    } else if (a.ext === ".sql" && /migrations?\//.test(a.rel)) {
      a.texto.split("\n").forEach((l, i) => {
        if (/gen_random_uuid\(\)/.test(l) && /default/i.test(l) && /\bid\b/i.test(l)) saida.push(violacao(id, "aviso", a.rel, i + 1, "id com UUID v4 do banco", COMO));
      });
    }
  }
  return saida;
}
