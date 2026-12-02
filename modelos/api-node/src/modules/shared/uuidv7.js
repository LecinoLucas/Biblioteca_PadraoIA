// Gerador de UUID v7 (RFC 9562) em JavaScript puro usando node:crypto.
// Carrega o timestamp Unix em milissegundos nos 48 bits mais significativos,
// garantindo ordenação cronológica e melhor localidade nos índices B-Tree do PostgreSQL.
import { randomBytes } from "node:crypto";

let lastMs = 0;
let seq = 0;

export function uuidv7(nowMs = Date.now()) {
  const bytes = randomBytes(16);
  let ms = Math.max(nowMs, lastMs);
  if (ms === lastMs) {
    seq = (seq + 1) & 0x0fff;
    if (seq === 0) ms += 1;
  } else {
    seq = ((bytes[6] & 0x0f) << 8) | bytes[7];
  }
  lastMs = ms;

  // 48 bits de timestamp big-endian
  const hi = Math.floor(ms / 0x10000);
  const lo = ms % 0x10000;
  bytes[0] = (hi >>> 24) & 0xff;
  bytes[1] = (hi >>> 16) & 0xff;
  bytes[2] = (hi >>> 8) & 0xff;
  bytes[3] = hi & 0xff;
  bytes[4] = (lo >>> 8) & 0xff;
  bytes[5] = lo & 0xff;

  // versão 7 (0111) + 12 bits monotônicos/aleatórios
  bytes[6] = 0x70 | ((seq >>> 8) & 0x0f);
  bytes[7] = seq & 0xff;

  // variante RFC 9562 (10xx)
  bytes[8] = (bytes[8] & 0x3f) | 0x80;

  const hex = bytes.toString("hex");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

export const UUID_V7_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-7[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
