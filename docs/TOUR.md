# Tutorial guiado dos sistemas (kit de tour)

Um tutorial por tela, feito **uma vez** na biblioteca e instalado em cada sistema. O sistema só escreve os passos; ninguém programa o tour de novo.

## O que vem no kit (`modelos/tour/`)
| Arquivo | Para quê |
|---|---|
| `tour.js` | Carrega o driver.js só quando pedido; filtra os passos pelos elementos que existem na tela; guarda "já viu" por navegador; nunca lança erro. |
| `tour.css` | Visual do balão só com tokens (claro e escuro). |
| `vendor/driver.js/` | Cópia fixa do `driver.js@1.14.0` (MIT), com hashes no `LEIA-ME.md`. |
| `BotaoTour.jsx` | Botão "Como usar" para React (opcional abrir sozinho na primeira visita). |
| `tour.passos.exemplo.js` | Modelo do arquivo de passos do sistema. |
| `ADR-tour.md` | Modelo da decisão (um ADR por sistema, exigido pelo padrão). |

## Instalar em um sistema
```
node les/instalar-tour.mjs <pasta-do-frontend> --adr docs/decisoes/00NN-tour-guiado.md
node les/instalar-tour.mjs <site-estatico> --modulo public --sem-react
```
Cria `public/vendor/driver.js/`, `public/tour/tour.css`, `src/tour/tour.js`, `src/tour/tour.passos.js` e `src/tour/BotaoTour.jsx`. Nunca sobrescreve.

**Servidor que só entrega `/assets/`** (ex.: o Catálogo, com lista de arquivos permitidos): use `--bundler`. Os arquivos vão para `src/tour/vendor/` e `src/tour/tour.css`, e o Vite os empacota com hash em `/assets/`. No código: `import script from "./vendor/driver.js.iife.js?url"`, idem `driver.css?url` e `tour.css?url`, e passe `opcoes={{ urls: { script, driverCss, css } }}` ao `BotaoTour`. Descubra qual caso é **abrindo o tutorial num build de verdade**, não só no `vite dev`.

## Usar
1. Marque na tela os elementos: `<nav data-tour="menu">`.
2. Escreva os passos em `tour.passos.js` (`{ alvo: "menu", titulo, texto }`); passo cujo elemento não está visível na tela é ignorado.
3. Coloque `<BotaoTour id="inicio" passos={TOURS.inicio} />` num lugar fixo do cabeçalho (o mesmo em todos os sistemas). Sem React: `bindTour` do seu código chama `iniciarTour(TOURS.inicio, { id: "inicio" })`.
4. Primeira visita (opcional): `abrirNaPrimeiraVez` ou `iniciarTourSePrimeiraVez`. Por padrão **não abre sozinho**.

## Regras
- Textos em português do Brasil, curtos, falando com quem usa.
- Cor só por token (ver `docs/TOKENS.md`): o `tour.css` usa `--surface`, `--fg`, `--fg-2`, `--line-strong`, `--hover-strong`, `--brand`, `--brand-solid`, `--on-brand`.
- Cada sistema registra o uso num ADR próprio (modelo em `modelos/tour/ADR-tour.md`). Sistema que é aplicativo instalável decide se o tutorial funciona offline.
- Atualizar o driver.js: na biblioteca (`npm pack driver.js@<versão>`, trocar os arquivos e hashes), depois reinstalar nos sistemas e rodar testes de acessibilidade com o tutorial aberto.
