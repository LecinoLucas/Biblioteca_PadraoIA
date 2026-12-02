#!/usr/bin/env node
// Gancho do Claude Code (PostToolUse em Edit/Write): confere o arquivo que a IA acabou de mexer.
// Se violar o padrão, sai com código 2 e devolve o erro para a IA, que corrige na hora (em vez de descobrir só no CI).
import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

let entrada = "";
process.stdin.on("data", (c) => { entrada += c; });
process.stdin.on("end", () => {
  let arquivo = "";
  try {
    const dados = JSON.parse(entrada || "{}");
    arquivo = dados?.tool_input?.file_path || dados?.tool_input?.path || "";
  } catch { /* sem JSON: nada a conferir */ }
  if (!arquivo) process.exit(0);
  const raiz = process.env.CLAUDE_PROJECT_DIR || process.cwd();
  const r = spawnSync(process.execPath, [path.join(path.dirname(fileURLToPath(import.meta.url)), "les-check.mjs"), "--raiz", raiz, "--arquivos", path.relative(raiz, path.resolve(raiz, arquivo))], { encoding: "utf8" });
  if (r.status === 1) {
    process.stderr.write(`${r.stderr}\nLES v3: corrija o arquivo acima seguindo o padrão (AGENTS.md) antes de continuar.\n`);
    process.exit(2);
  }
  process.exit(0);
});
