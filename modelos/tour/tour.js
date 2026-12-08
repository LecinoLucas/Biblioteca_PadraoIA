// Kit de tutorial guiado do padrão Alphamen (biblioteca driver.js, ver ADR do projeto e docs/TOUR.md da biblioteca).
// Igual em todos os sistemas: o sistema só descreve os PASSOS (arquivo de dados). Nada de código de tour por sistema.
// Os elementos do tutorial são marcados na tela com data-tour="nome" (não dependem de classe nem da ordem do HTML).

const PADRAO = {
  baseDriver: "/vendor/driver.js/", // onde ficam driver.js.iife.js e driver.css
  css: "/tour/tour.css", // visual do tutorial, feito só com tokens
  prefixoMemoria: "tour-visto:",
};

const TEXTOS = { proximo: "Próximo", voltar: "Voltar", concluir: "Concluir", progresso: "{{current}} de {{total}}" };

function anexar(tag, atributos) {
  return new Promise((resolve, reject) => {
    const el = document.createElement(tag);
    Object.assign(el, atributos);
    el.onload = resolve;
    el.onerror = () => reject(new Error("Falha ao carregar " + (atributos.src || atributos.href)));
    document.head.appendChild(el);
  });
}

let promessaDriver = null;
/** Carrega a biblioteca só na primeira vez que o tutorial é pedido (uma vez por página). */
export function carregarDriver(opcoes = {}) {
  if (window.driver?.js?.driver) return Promise.resolve(window.driver.js.driver);
  const { baseDriver, css, urls } = { ...PADRAO, ...opcoes };
  // `urls` (opcional) troca os três endereços, para quem deixa o Vite empacotar os arquivos (import "...?url").
  const alvo = { script: baseDriver + "driver.js.iife.js", driverCss: baseDriver + "driver.css", css, ...urls };
  promessaDriver ??= Promise.all([
    anexar("link", { rel: "stylesheet", href: alvo.driverCss }),
    anexar("link", { rel: "stylesheet", href: alvo.css }),
    anexar("script", { src: alvo.script }),
  ]).then(() => window.driver.js.driver, (erro) => {
    promessaDriver = null; // deixa tentar de novo se a rede falhou
    throw erro;
  });
  return promessaDriver;
}

/** Passos de um tutorial: [{ alvo: "agenda", titulo, texto }]. `alvo` é o valor de data-tour (ou um seletor CSS começando por "#", "." ou "["). */
export function passosVisiveis(passos, raiz = document) {
  const seletor = (alvo) => (/^[#.[]/.test(alvo) ? alvo : `[data-tour="${alvo}"]`);
  // só entra o elemento que está de fato na tela (existe, tem tamanho e não está fora da janela, como o menu fechado no celular)
  const naTela = (el) => {
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && r.right > 0 && r.left < window.innerWidth;
  };
  return passos
    .filter((p) => { const el = raiz.querySelector(seletor(p.alvo)); return el && naTela(el); })
    .map((p) => ({ element: seletor(p.alvo), popover: { title: p.titulo, description: p.texto } }));
}

// O driver.js marca o elemento em destaque com aria-haspopup/aria-expanded/aria-controls. Em elemento sem papel interativo
// (um <div> ou <nav>) isso é ARIA inválido (axe: aria-allowed-attr), então tiramos nesses casos.
const INTERATIVOS = "button, a[href], input, select, textarea, summary, [role]";
function limparAriaInvalido(el) {
  if (!el || el.matches?.(INTERATIVOS)) return;
  for (const atributo of ["aria-haspopup", "aria-expanded", "aria-controls"]) el.removeAttribute(atributo);
}

function lerMemoria(chave) {
  try { return localStorage.getItem(chave) === "1"; } catch { return false; }
}
function gravarMemoria(chave) {
  try { localStorage.setItem(chave, "1"); } catch { /* sem armazenamento: o tutorial só reaparece */ }
}

/** Abre o tutorial. Devolve true se abriu (ao menos um passo existe na tela). Nunca lança erro: sem a biblioteca o sistema segue normal. */
export async function iniciarTour(passos, opcoes = {}) {
  try {
    const driver = await carregarDriver(opcoes);
    const steps = passosVisiveis(passos, opcoes.raiz);
    if (!steps.length) return false;
    const chaveMemoria = opcoes.id ? (opcoes.prefixoMemoria ?? PADRAO.prefixoMemoria) + opcoes.id : null;
    const instancia = driver({
      showProgress: true,
      allowClose: true,
      nextBtnText: TEXTOS.proximo,
      prevBtnText: TEXTOS.voltar,
      doneBtnText: TEXTOS.concluir,
      progressText: TEXTOS.progresso,
      popoverClass: "tour-popover",
      steps,
      onHighlighted: limparAriaInvalido,
      onDestroyed: () => { if (chaveMemoria) gravarMemoria(chaveMemoria); },
    });
    instancia.drive();
    return true;
  } catch {
    return false;
  }
}

/** Abre sozinho só na primeira vez em que a pessoa vê esta tela (por navegador). Depois, só pelo botão. */
export async function iniciarTourSePrimeiraVez(id, passos, opcoes = {}) {
  const chave = (opcoes.prefixoMemoria ?? PADRAO.prefixoMemoria) + id;
  if (lerMemoria(chave)) return false;
  return iniciarTour(passos, { ...opcoes, id });
}
