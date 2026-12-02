// Higiene dos testes (LES-22 a 25): sem esperas fixas, sem .only/skip escondido, sem teste que não verifica nada,
// e em teste de navegador, locators por papel/rótulo/texto em vez de CSS.
import { dica, ehTeste, violacao } from "../nucleo.mjs";

export const id = "LES-22";
export const titulo = "Testes de verdade: sem espera fixa, sem .only/skip mudo, sem teste sem verificação, locators por papel";

const D = {
  espera: dica({
    motivo: "espera fixa passa na sua máquina e falha na do CI (foi a causa de testes que quebravam de vez em quando aqui). Teste instável é bug: conserte a causa.",
    errado: "await page.waitForTimeout(300);      // ou: time.sleep(1)  /  await new Promise(r => setTimeout(r, 500))",
    certo: 'await expect(page.getByText("Item criado.")).toBeVisible();   // espera até a condição valer, com limite de tempo',
    copie: "e2e/jornada.spec.js do sistema gerado (assertions que esperam sozinhas)",
  }),
  foco: dica({
    motivo: ".only deixa o resto da suíte sem rodar e o CI fica verde sem testar quase nada.",
    errado: "test.only('...', ...)      // ou: describe.only / it.only",
    certo: "tire o .only antes de commitar (rode só um teste pelo nome: node --test --test-name-pattern=\"criar item\")",
    copie: "src/app.test.js",
  }),
  pulado: dica({
    motivo: "teste pulado sem explicação vira esquecido para sempre e esconde uma falha real.",
    errado: "test.skip('cria item', ...)      // ou: @pytest.mark.skip",
    certo: "conserte o teste ou apague-o; se precisar pular, diga o motivo na mesma linha: test.skip(cond, 'depende do serviço X')  // ou um comentário",
    copie: "—",
  }),
  semVerificacao: dica({
    motivo: "teste que roda o código mas não confere nada aumenta a cobertura sem provar coisa alguma (IA faz muito isso).",
    errado: "test('cria item', async () => { await servico.criar({ nome: 'a' }); });",
    certo: "test('criar item devolve o item com id', async () => { const item = await servico.criar(...); assert.ok(item.id); });",
    copie: "src/app.test.js (cada teste confere status, corpo e formato do erro)",
  }),
  locator: dica({
    motivo: "seletor CSS quebra a cada mudança de visual e não testa o que o usuário vê. Papel, rótulo e texto também garantem acessibilidade.",
    errado: "page.locator('.btn-primary > span')      // ou: page.$('#salvar')",
    certo: "page.getByRole('button', { name: 'Salvar' })      // getByLabel, getByText, getByTestId (último caso)",
    copie: "e2e/jornada.spec.js",
  }),
};

export function conferir({ arquivos }) {
  const saida = [];
  const add = (regra, nivel, a, linha, msg, como) => saida.push(violacao(regra, nivel, a.rel, linha, msg, como));
  for (const a of arquivos) {
    if (!ehTeste(a.rel) || ![".js", ".mjs", ".ts", ".jsx", ".tsx", ".py"].includes(a.ext)) continue;
    const ls = a.texto.split("\n");
    const py = a.ext === ".py";
    ls.forEach((l, i) => {
      if (l.includes("les-ok") || /^\s*(\/\/|#|\*)/.test(l)) return;
      if (/waitForTimeout\(|\btime\.sleep\(|\basyncio\.sleep\(\s*\d|new Promise\(\s*\(?\s*\w+\s*\)?\s*=>\s*setTimeout\(/.test(l)) add("LES-22", "erro", a, i + 1, "espera fixa no teste", D.espera);
      if (/\b(test|it|describe|context)\.only\(|\bfit\(|\bfdescribe\(/.test(l)) add("LES-23", "erro", a, i + 1, ".only esquecido (o resto da suíte não roda)", D.foco);
      if (/\b(test|it|describe)\.skip\(|\bxit\(|\bxdescribe\(|@pytest\.mark\.skip\b|\bpytest\.skip\(/.test(l) && !/(\/\/|#)\s*\S.{7,}|reason\s*=|skip\([^,()]+,\s*['"`][^'"`]{8,}/.test(l)) {
        add("LES-23", "aviso", a, i + 1, "teste pulado sem motivo escrito", D.pulado);
      }
      if (/\.locator\(\s*['"`][.#\[]|\.\$\(\s*['"`]|xpath=|\/\/\*\[/.test(l) && /page|locator|frame/.test(a.texto.slice(0, 4000))) add("LES-25", "aviso", a, i + 1, "locator por CSS/XPath em teste de navegador", D.locator);
    });
    saida.push(...(py ? semVerificacaoPython(a, ls) : semVerificacaoJs(a, ls)).map((n) => violacao("LES-24", "erro", a.rel, n.linha, `teste "${n.nome}" não verifica nada`, D.semVerificacao)));
  }
  return saida;
}

const VERIFICA_JS = /\bassert\b|\bexpect\b|\.rejects\b|\.throws\b|\bt\.(ok|equal|deepEqual)|\bfail\(/;
function semVerificacaoJs(a, ls) {
  const achados = [];
  for (let i = 0; i < ls.length; i += 1) {
    const m = /^\s*(?:test|it)\s*(?:\.\w+)?\(\s*(['"`])(.+?)\1/.exec(ls[i]);
    if (!m || !/=>\s*\{|function\s*\(/.test(ls[i])) continue;
    let prof = 0;
    let corpo = "";
    for (let j = i; j < ls.length; j += 1) {
      for (const c of ls[j].replace(/(["'`]).*?\1/g, "")) { if (c === "{") prof += 1; else if (c === "}") prof -= 1; }
      corpo += `${ls[j]}\n`;
      if (prof <= 0 && (j > i || /\{/.test(ls[i]))) { if (!VERIFICA_JS.test(corpo)) achados.push({ linha: i + 1, nome: m[2] }); i = j; break; }
    }
  }
  return achados;
}

function semVerificacaoPython(a, ls) {
  const achados = [];
  for (let i = 0; i < ls.length; i += 1) {
    const m = /^(\s*)(?:async\s+)?def\s+(test_\w+)\s*\(/.exec(ls[i]);
    if (!m) continue;
    const base = m[1].length;
    let corpo = "";
    let j = i + 1;
    while (j < ls.length && (ls[j].trim() === "" || ls[j].match(/^(\s*)/)[1].length > base)) { corpo += `${ls[j]}\n`; j += 1; }
    if (!/\bassert\b|pytest\.raises|pytest\.fail|\.assert_\w+\(|assertEqual/.test(corpo)) achados.push({ linha: i + 1, nome: m[2] });
    i = j - 1;
  }
  return achados;
}
