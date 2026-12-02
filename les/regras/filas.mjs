// LES-08: fila, cache distribuído e mensageria só com problema comprovado (ADR registrando o gatilho).
import fs from "node:fs";
import path from "node:path";
import { dica, violacao } from "../nucleo.mjs";

export const id = "LES-08";
export const titulo = "Fila/Redis/Kafka só com decisão registrada (ADR) que cite o motivo";
const PACOTES = ["bullmq", "bull", "bee-queue", "agenda", "kafkajs", "amqplib", "ioredis", "redis", "@aws-sdk/client-sqs", "nats", "celery", "rq", "dramatiq", "huey", "arq", "kafka-python", "aiokafka", "confluent-kafka", "pika", "aio-pika", "kombu"];
const COMO = dica({
  motivo: "fila e Redis custam operação (mais um serviço, mais uma falha). Só valem com problema medido.",
  errado: "npm install bullmq   // sem decisão registrada",
  certo: 'docs/decisoes/0002-fila.md: "Adotamos o bullmq porque o envio passa de 30 s (medido em ...)". Sem gatilho: tabela no banco.',
  copie: "docs/decisoes/0001-estrutura.md (formato do ADR)",
});

export function conferir({ arquivos, raiz }) {
  const saida = [];
  const adrs = path.join(raiz, "docs", "decisoes");
  const texto = fs.existsSync(adrs) ? fs.readdirSync(adrs).map((f) => fs.readFileSync(path.join(adrs, f), "utf8").toLowerCase()).join("\n") : "";
  for (const a of arquivos) {
    if (/(^|\/)(requirements[\w.-]*\.txt|pyproject\.toml)$/.test(a.rel)) {
      for (const nome of PACOTES) {
        if (new RegExp(`(^|\\n)\\s*["']?${nome.replace(/[-.]/g, "[-_.]")}(?![\\w-])`, "i").test(a.texto) && !texto.includes(nome)) saida.push(violacao(id, "erro", a.rel, 1, `dependência "${nome}" sem ADR`, COMO));
      }
      continue;
    }
    if (!/(^|\/)package\.json$/.test(a.rel)) continue;
    let pkg;
    try { pkg = JSON.parse(a.texto); } catch { continue; }
    for (const nome of Object.keys(pkg.dependencies || {})) {
      if (PACOTES.includes(nome) && !texto.includes(nome)) saida.push(violacao(id, "erro", a.rel, 1, `dependência "${nome}" sem ADR`, COMO));
    }
  }
  return saida;
}
