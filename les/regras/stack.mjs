// LES-27: não criar stacks diferentes. Framework, ORM, kit de estilo ou banco FORA da stack de referência só entram com decisão (ADR) registrada.
import fs from "node:fs";
import path from "node:path";
import { dica, violacao } from "../nucleo.mjs";

export const id = "LES-27";
export const titulo = "Stack de referência: nada de framework, ORM, kit de estilo ou banco novo sem ADR";

// A stack de referência (decisão 0011): Node ESM + Express + Prisma + Zod + PostgreSQL; React + Vite + Tailwind + React Query; Python: FastAPI + SQLAlchemy.
export const BLOQUEADOS = {
  node: {
    "servidor (use Express)": ["fastify", "koa", "@hapi/hapi", "hapi", "@nestjs/core", "restify", "sails", "@adonisjs/core"],
    "site (use React + Vite)": ["vue", "@angular/core", "svelte", "solid-js", "next", "nuxt", "@remix-run/react", "gatsby", "preact"],
    "acesso a dados (use Prisma)": ["sequelize", "typeorm", "mongoose", "knex", "@mikro-orm/core", "drizzle-orm", "objection"],
    "estilo (use Tailwind + tokens.css)": ["styled-components", "@emotion/react", "@mui/material", "antd", "@chakra-ui/react", "bootstrap", "bulma", "@mantine/core"],
    "banco (use PostgreSQL)": ["mysql", "mysql2", "mongodb", "sqlite3", "better-sqlite3", "@libsql/client"],
  },
  python: {
    "servidor (use FastAPI)": ["django", "flask", "tornado", "bottle", "pyramid", "sanic"],
    "banco (use PostgreSQL + SQLAlchemy)": ["peewee", "tortoise-orm", "pymongo", "mysqlclient", "pymysql"],
  },
};

const COMO = dica({
  motivo: "cada stack nova multiplica manutenção, treino e risco; a plataforma é feita para muitos sistemas pequenos com UMA base.",
  errado: "npm install fastify      // ou: knex, vue, styled-components, mysql2",
  certo: "use o equivalente da stack de referência; se houver motivo de verdade, escreva o ADR em docs/decisoes/ citando o pacote e o porquê",
  copie: "docs/decisoes/0011-stack-de-referencia.md (a lista) e o sistema gerado por `node les/novo.mjs`",
  extra: "Antes de decidir, chame o agente `guardiao-de-stack` (.claude/agents/guardiao-de-stack.md).",
});

export function conferir({ arquivos, raiz }) {
  const saida = [];
  if (!fs.existsSync(path.join(raiz, ".les", "projeto.json"))) return saida; // só vale em projeto que declarou o tipo
  const adrs = path.join(raiz, "docs", "decisoes");
  const decisoes = fs.existsSync(adrs) ? fs.readdirSync(adrs).map((f) => fs.readFileSync(path.join(adrs, f), "utf8").toLowerCase()).join("\n") : "";
  const registrado = (nome) => decisoes.includes(nome.toLowerCase());
  for (const a of arquivos) {
    if (/(^|\/)package\.json$/.test(a.rel)) {
      let pkg;
      try { pkg = JSON.parse(a.texto); } catch { continue; }
      const deps = Object.keys({ ...pkg.dependencies, ...pkg.devDependencies });
      for (const [categoria, nomes] of Object.entries(BLOQUEADOS.node)) {
        for (const nome of nomes) if (deps.includes(nome) && !registrado(nome)) saida.push(violacao(id, "erro", a.rel, 1, `"${nome}" fora da stack de referência — ${categoria}`, COMO));
      }
    } else if (/(^|\/)(requirements[\w.-]*\.txt|pyproject\.toml)$/.test(a.rel)) {
      for (const [categoria, nomes] of Object.entries(BLOQUEADOS.python)) {
        for (const nome of nomes) {
          if (new RegExp(`(^|\\n)\\s*["']?${nome}(?![\\w-])`, "i").test(a.texto) && !registrado(nome)) saida.push(violacao(id, "erro", a.rel, 1, `"${nome}" fora da stack de referência — ${categoria}`, COMO));
        }
      }
    }
  }
  return saida;
}
