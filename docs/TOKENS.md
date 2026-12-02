# Tokens de tema (padrão Alphamen v1)

> Decisão `decisoes/0003`. Fonte canônica: `frontend/src/tokens.css` neste repositório. Os outros sistemas usam uma **cópia idêntica** do arquivo.
> Regra: **nenhuma cor, sombra ou raio escrito direto nas telas**; só `var(--token)`.

## Três níveis
1. **Brutos:** valores de cor/escala (ficam dentro de `tokens.css`).
2. **Semânticos:** o que as telas usam (tabela abaixo). Trocar o tema ou a marca é trocar esses valores.
3. **De componente:** só quando um componente precisa de variação própria (ex.: `--button-radius`), definidos perto do componente e apontando para um semântico.

## Tokens semânticos
| Token | Uso |
|---|---|
| `--app` | fundo da página |
| `--surface`, `--surface-2` | cartões, painéis; nível acima |
| `--field` | fundo de campos de formulário |
| `--line`, `--line-strong` | bordas e divisores |
| `--hover`, `--hover-strong` | fundo de itens ao passar o mouse |
| `--fg`, `--fg-2`, `--muted`, `--subtle` | texto, do mais forte ao mais discreto |
| `--brand`, `--brand-solid`, `--brand-hover`, `--on-brand` | cor da marca, botão primário e texto sobre ela |
| `--shadow`, `--shadow-pop` | sombra de cartão e de janela |

Claro e escuro: `:root[data-theme="dark"]` (padrão) e `:root[data-theme="light"]`; o usuário alterna e a escolha fica salva.

## Mapa para os outros sistemas (usado nas fases de cada um)
| Catálogo hoje | Canônico |
|---|---|
| `--paper` | `--app` |
| `--surface`, `--surface-2`, `--surface-3` | `--surface`, `--surface-2`, `--field` |
| `--ink`, `--forest` | `--fg` |
| `--muted`, `--muted-2`, `--muted-3` | `--muted`, `--subtle` |
| `--hair`, `--line`, `--line-2` | `--line`, `--line-strong` |
| `--brand`, `--brand-text`, `--accent` | `--brand`, `--brand-solid` (a loja pública continua usando a cor da marca da empresa) |
| `--ok-*`, `--bad-*`, `--warn-*`, `--scrim` | mantêm-se (estados) |

Os nomes antigos viram **apelidos** (`--paper: var(--app)`) durante a migração, para nada quebrar.

## Como conferir
- Contraste e acessibilidade em claro e escuro no CI (painel: testes e2e; catálogo: `npm run test:e2e`).
