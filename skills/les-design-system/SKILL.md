---
name: les-design-system
description: Padrão centralizado de Design System e tokens semânticos do LES. Garante consistência visual, Dark Mode nativo e fidelidade à base shadcn/ui sem CSS duplicado ou cores hardcoded.
---

# Design System e Tokens Semânticos no LES

> **Padrão**: Lucas Engineering Standard (LES) — Frontend Foundation 2.1  
> **Template de Referência**: `templates/frontend/tokens-tema.css`

---

## 1. Princípios Visuais do Design System

- **Elegância Empresarial**: Visual limpo, profissional, moderno, com respiro e hierarquia nítida.
- **Zero Classes Arbitrárias**: Estilização estrita via variáveis CSS semânticas e tokens Tailwind. Proibido usar cores hexadecimais hardcoded (`#1e293b`) ou valores arbitrários (`p-[13px]`).
- **Dark Mode Nativo**: Todos os componentes devem ser calibrados com contraste ideal tanto no tema Claro quanto no Escuro.

---

## 2. Tabela de Tokens Semânticos Canônicos

| Token Semântico | Finalidade de Uso | Exemplo de Aplicação |
| :--- | :--- | :--- |
| `--background` | Fundo principal da página | `bg-background` |
| `--card` | Fundo de superfícies elevadas e painéis | `bg-card text-card-foreground` |
| `--primary` | Ações de destaque e botões principais | `bg-primary text-primary-foreground` |
| `--secondary` | Ações secundárias e elementos de apoio | `bg-secondary text-secondary-foreground` |
| `--muted` | Textos e fundos atenuados | `text-muted-foreground bg-muted` |
| `--destructive` | Ações perigosas e erros críticos | `bg-destructive text-destructive-foreground` |
| `--success` | Confirmações e indicadores positivos | `text-emerald-600 bg-emerald-50` |
| `--warning` | Alertas e estados pendentes | `text-amber-600 bg-amber-50` |
| `--border` | Divisórias e bordas sutis | `border-border` |
| `--radius` | Arredondamento padrão de bordas | `rounded-md` (`0.5rem`) |

---

## 3. Diretrizes de Tipografia e Espaçamento

- **Escala de Espaçamento Modular**: Utilizar múltiplos de 4px (`p-2`, `p-4`, `p-6`, `p-8`).
- **Hierarquia Tipográfica**:
  - `H1 (2xl/3xl, Bold)`: Título principal da página no Page Header.
  - `H2 (xl, SemiBold)`: Títulos de seções ou abas.
  - `H3 (lg, Medium)`: Títulos de cards e modais.
  - `Body (sm/base, Regular)`: Conteúdo textual e tabelas.
  - `Caption (xs, Medium)`: Labels de apoio, badges e tooltips.
