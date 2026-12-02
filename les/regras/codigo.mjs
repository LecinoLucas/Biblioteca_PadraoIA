// Padrões de código que a IA mais erra: erro engolido (LES-14), process.env espalhado (LES-15), rota sem validação (LES-16),
// lista sem paginação (LES-17), SQL montado por texto (LES-18), módulo sem teste (LES-19), função enorme (LES-20), console.log (LES-21).
import path from "node:path";
import { dica, ehTeste, violacao } from "../nucleo.mjs";

export const id = "LES-14";
export const titulo = "Padrões de código: erro engolido, configuração, validação, paginação, SQL seguro, teste, função pequena, log";

const JS = new Set([".js", ".mjs", ".cjs", ".ts", ".jsx", ".tsx"]);
const ehServidorJs = (a) => JS.has(a.ext) && !/\.(jsx|tsx)$/.test(a.rel) && !/(^|\/)(web|frontend|client|public|ui)\//.test(a.rel) && !ehTeste(a.rel) && !/(^|\/)(scripts?|migrations?|e2e)\//.test(a.rel) && !/\.config\.[mc]?[jt]s$/.test(a.rel) && !/(^|\/)prisma\/seed[^/]*\.[mc]?[jt]s$/.test(a.rel);
const ehPython = (a) => a.ext === ".py" && !ehTeste(a.rel) && !/(^|\/)(scripts?|migrations?|alembic)\//.test(a.rel);
const linhasDe = (a) => a.texto.split("\n");

const D = {
  catch: dica({
    motivo: "erro engolido esconde o problema de verdade (foi assim que um bug ficou horas sem aparecer). Quem lê o código precisa saber que foi de propósito.",
    errado: "try { ... } catch {}      // ou: .catch(() => {})      // ou: except Exception: pass",
    certo: "try { ... } catch (err) { log.error({ err }, \"falha ao salvar\"); throw err; }\n// se ignorar for mesmo certo, diga por quê: catch { /* sem armazenamento: vale só nesta visita */ }",
    copie: "src/app.js (handlers de erro com log e requestId)",
  }),
  env: dica({
    motivo: "configuração lida em qualquer arquivo vira bagunça: ninguém sabe quais variáveis existem nem valida na subida.",
    errado: "const porta = process.env.PORT   // dentro de um serviço ou rota",
    certo: "import { config } from \"./config.js\";  const porta = config.porta   // config.js lê, valida e dá o padrão",
    copie: "src/config.js do sistema gerado por `novo.mjs` (Python: app/config.py)",
  }),
  entrada: dica({
    motivo: "dado de fora entra sem conferir: campo faltando vira erro 500 e dado ruim chega ao banco.",
    errado: "const { nome } = req.body;   // usa direto",
    certo: "const r = criarItemSchema.safeParse(req.body);  if (!r.success) return res.status(422).json({ success: false, message: primeiraMensagem(r.error) });",
    copie: "modules/itens/itens.schemas.js + itens.routes.js (Python: schemas.py com Pydantic)",
  }),
  pagina: dica({
    motivo: "lista sem limite funciona com 10 registros e derruba o sistema com 100 mil.",
    errado: "prisma.item.findMany({ where })      // ou: session.query(Item).all()",
    certo: "prisma.item.findMany({ where, take: pageSize, skip: (page - 1) * pageSize })   // e devolve { items, pagination }",
    copie: "modules/itens/itens.repository.js e modules/shared/paginacao.js",
  }),
  sql: dica({
    motivo: "SQL montado juntando texto deixa qualquer um injetar comandos (SQL injection).",
    errado: "db.query(`select * from itens where nome = '${nome}'`)",
    certo: "db.query(\"select * from itens where nome = $1\", [nome])      // ou o ORM (Prisma / SQLAlchemy)",
    copie: "o repositório do módulo (único lugar que fala com o banco)",
  }),
  teste: dica({
    motivo: "módulo sem teste quebra sem ninguém ver, e a IA não tem como saber se a mudança dela funcionou.",
    errado: "modules/pedidos/ com service e rotas, sem nenhum teste",
    certo: "teste cobrindo o serviço e as rotas do módulo (caminho feliz, validação 422, 404/409)",
    copie: "src/app.test.js (Node) ou tests/test_app.py (Python) do sistema gerado",
  }),
  funcao: dica({
    motivo: "função longa faz coisa demais: difícil de testar e de entender.",
    errado: "uma função de 150 linhas",
    certo: "funções de até ~60 linhas, cada uma com um trabalho (extraia o que for um passo com nome)",
    copie: "modules/itens/itens.service.js (funções curtas, uma regra cada)",
  }),
  log: dica({
    motivo: "console.log/print não tem nível, não tem requestId e se perde em produção.",
    errado: "console.log(\"salvou\", item)      // ou: print(item)",
    certo: "log.info({ requestId, itemId }, \"item salvo\")      // pino (Node) / logging (Python)",
    copie: "src/app.js (pino) ou app/main.py (logging)",
  }),
};

export function conferir({ arquivos }) {
  const saida = [];
  const add = (regra, nivel, a, linha, msg, como) => saida.push(violacao(regra, nivel, a.rel, linha, msg, como));
  for (const a of arquivos) {
    if (JS.has(a.ext) && !ehTeste(a.rel)) {
      const ls = linhasDe(a);
      ls.forEach((l, i) => {
        if (l.includes("les-ok")) return;
        // LES-14: catch vazio (sem comentário) e .catch(() => {})
        if (/\.catch\(\s*\(\s*\w*\s*\)\s*=>\s*\{\s*\}\s*\)/.test(l) && !/\/\/|\/\*/.test(l)) add("LES-14", "erro", a, i + 1, ".catch(() => {}) engole o erro", D.catch);
        if (/catch\s*(\([^)]*\))?\s*\{\s*\}/.test(l)) add("LES-14", "erro", a, i + 1, "catch vazio, sem dizer por quê", D.catch);
        else if (/catch\s*(\([^)]*\))?\s*\{\s*$/.test(l) && /^\s*\}/.test(ls[i + 1] || "")) add("LES-14", "erro", a, i + 1, "catch vazio, sem dizer por quê", D.catch);
      });
    }
    if (ehServidorJs(a)) {
      const ls = linhasDe(a);
      const ehConfig = /(^|\/)(config|env|settings)[^/]*\.[mc]?[jt]s$/.test(a.rel);
      const ehEntrada = /(^|\/)(server|main|index)\.[mc]?[jt]s$/.test(a.rel);
      ls.forEach((l, i) => {
        if (l.includes("les-ok") || /^\s*(\/\/|\*)/.test(l)) return;
        if (/process\.env\b/.test(l) && !ehConfig) add("LES-15", "erro", a, i + 1, "process.env fora do arquivo de configuração", D.env);
        if (/\bconsole\.(log|info|debug)\(/.test(l) && !ehEntrada) add("LES-21", "erro", a, i + 1, "console.log em código de produção", D.log);
        if (/(query|execute|\$queryRawUnsafe|\$executeRawUnsafe|raw)\(\s*`[^`]*\$\{/.test(l) || /\$(query|execute)RawUnsafe\(/.test(l)) add("LES-18", "erro", a, i + 1, "SQL montado por texto", D.sql);
        if (/\.findMany\(/.test(l) && !/take\s*:/.test(ls.slice(i, i + 8).join(" ").split("findMany(").slice(0, 2).join("findMany("))) add("LES-17", "aviso", a, i + 1, "findMany sem take (lista sem limite)", D.pagina);
      });
      if (/\.routes?\.[mc]?[jt]s$|(^|\/)routes?\//.test(a.rel) && /req\.(body|query)\b/.test(a.texto) && !/safeParse|\.parse\(|validate|Schema/.test(a.texto)) {
        add("LES-16", "erro", a, 1, "a rota usa req.body/req.query sem validar", D.entrada);
      }
      funcoesGrandes(a, add);
    }
    if (ehPython(a)) {
      const ls = linhasDe(a);
      const ehConfig = /(^|\/)(config|settings)\.py$/.test(a.rel);
      ls.forEach((l, i) => {
        if (l.includes("les-ok") || /^\s*#/.test(l)) return;
        if (/^\s*except\b[^:]*:\s*(pass|\.\.\.)?\s*$/.test(l) && (/pass|\.\.\./.test(l) || /^\s*(pass|\.\.\.)\s*$/.test(ls[i + 1] || ""))) add("LES-14", "erro", a, i + 1, "except que engole o erro (pass)", D.catch);
        if (/^\s*except\s*:/.test(l)) add("LES-14", "erro", a, i + 1, "except sem tipo (pega até Ctrl+C)", D.catch);
        if (/\bos\.(environ|getenv)\b/.test(l) && !ehConfig) add("LES-15", "erro", a, i + 1, "os.environ fora do arquivo de configuração", D.env);
        if (/(^|[^\w.])print\(/.test(l)) add("LES-21", "erro", a, i + 1, "print() em código de produção", D.log);
        if (/\.(execute|exec_driver_sql)\(\s*f["']|\btext\(\s*f["']|\.execute\([^)]*["']\s*\+/.test(l)) add("LES-18", "erro", a, i + 1, "SQL montado por texto", D.sql);
        if (/\.query\([^)]*\)\.all\(\)\s*$/.test(l)) add("LES-17", "aviso", a, i + 1, ".all() sem limite", D.pagina);
      });
      if (/(^|\/)routes?\.py$|_routes?\.py$/.test(a.rel) && /request\.(json|query_params)\b/.test(a.texto) && !/BaseModel|Depends|Query\(/.test(a.texto)) {
        add("LES-16", "erro", a, 1, "a rota lê o corpo cru sem Pydantic", D.entrada);
      }
    }
  }
  saida.push(...modulosSemTeste(arquivos));
  return saida;
}

/** Função com mais de 80 linhas (aviso): conta chaves a partir de `function nome(` ou `const nome = (...) => {`. */
function funcoesGrandes(a, add) {
  const ls = linhasDe(a);
  for (let i = 0; i < ls.length; i += 1) {
    if (!/(^|\s)(async\s+)?function\s*\*?\s*\w*\s*\(|=\s*(async\s*)?(\([^)]*\)|\w+)\s*=>\s*\{\s*$/.test(ls[i]) || !/\{\s*$/.test(ls[i])) continue;
    let prof = 0;
    for (let j = i; j < ls.length; j += 1) {
      for (const c of ls[j].replace(/(["'`]).*?\1/g, "")) { if (c === "{") prof += 1; else if (c === "}") prof -= 1; }
      if (prof <= 0) { if (j - i > 80) add("LES-20", "aviso", a, i + 1, `função com ${j - i + 1} linhas (meta: até ~60)`, D.funcao); i = j; break; }
    }
  }
}

/** LES-19: todo módulo com serviço precisa de ao menos um teste que o cite (pelo nome da pasta). */
function modulosSemTeste(arquivos) {
  const saida = [];
  const modulos = new Map();
  for (const a of arquivos) {
    const m = /^(.*?modul(?:e|o)s)\/([^/]+)\//.exec(a.rel);
    if (m && m[2] !== "shared" && m[2] !== "comum" && m[2] !== "common" && /service|servico/.test(a.rel)) modulos.set(`${m[1]}/${m[2]}`, m[2]);
  }
  const testes = arquivos.filter((a) => ehTeste(a.rel));
  for (const [pasta, nome] of modulos) {
    const citado = testes.some((t) => t.rel.includes(`/${nome}/`) || t.rel.includes(`${nome}.`) || new RegExp(`/api/${nome}\\b|modules/${nome}\\b|/${nome}["'/ ?]`, "i").test(t.texto));
    if (!citado) saida.push(violacao("LES-19", "erro", pasta, 1, `módulo "${nome}" sem nenhum teste`, D.teste));
  }
  return saida;
}
