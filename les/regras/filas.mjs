// LES-08: fila, cache distribuído e mensageria só com problema comprovado (ADR registrando o gatilho).
import fs from "node:fs";
import path from "node:path";
import { violacao } from "../nucleo.mjs";

export const id = "LES-08";
export const titulo = "Fila/Redis/Kafka só com decisão registrada (ADR) que cite o motivo";
const PACOTES = ["bullmq", "bull", "bee-queue", "agenda", "kafkajs", "amqplib", "ioredis", "redis", "@aws-sdk/client-sqs", "nats"];
const COMO = "Antes de adicionar, escreva um ADR em docs/decisoes/ citando o pacote e o gatilho medido (ex.: tarefa que passa de X s). Sem gatilho, use tabela no banco.";

export function conferir({ arquivos, raiz }) {
  const saida = [];
  const adrs = path.join(raiz, "docs", "decisoes");
  const texto = fs.existsSync(adrs) ? fs.readdirSync(adrs).map((f) => fs.readFileSync(path.join(adrs, f), "utf8").toLowerCase()).join("\n") : "";
  for (const a of arquivos) {
    if (!/(^|\/)package\.json$/.test(a.rel)) continue;
    let pkg;
    try { pkg = JSON.parse(a.texto); } catch { continue; }
    for (const nome of Object.keys(pkg.dependencies || {})) {
      if (PACOTES.includes(nome) && !texto.includes(nome)) saida.push(violacao(id, "erro", a.rel, 1, `dependência "${nome}" sem ADR`, COMO));
    }
  }
  return saida;
}
