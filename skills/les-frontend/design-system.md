# Design System e Tokens Visuais do LES

> **Padrão**: Lucas Engineering Standard (LES) — Frontend  
> **Referência**: Tailwind CSS + shadcn/ui + CSS Variables

---

## 1. Princípio dos Design Tokens

Nenhum componente ou tela deve utilizar valores arbitrários de cores, espaçamentos ou bordas (`style={{ margin: 13 }}` ou classes mágicas `bg-[#1a2b3c]`). Toda estilização é fundamentada em **tokens semânticos** definidos via variáveis CSS.

---

## 2. Paleta de Cores Semântica

A paleta é estruturada por significado funcional, garantindo consistência entre temas Claro e Escuro:

| Token Semântico | Finalidade de Uso | Exemplo de Aplicação |
| :--- | :--- | :--- |
| `--background` / `--foreground` | Cor de fundo geral e texto principal da aplicação. | Fundo de página, títulos e textos de corpo. |
| `--card` / `--card-foreground` | Superfícies elevadas de cartões e modais. | Cards de listagem, painéis de formulários. |
| `--primary` / `--primary-foreground` | Ação primária, botões de destaque, links ativos. | Botão de "Salvar", "Confirmar", "Novo Registro". |
| `--secondary` / `--secondary-foreground` | Ações de apoio e botões secundários. | Botão de "Filtrar", "Exportar", "Voltar". |
| `--muted` / `--muted-foreground` | Textos de apoio, placeholders e fundos sutis. | Rótulos de ajuda, breadcrumbs, tags desabilitadas. |
| `--accent` / `--accent-foreground` | Realces de hover e seleção de itens em listas. | Destaque de linha de tabela, menu dropdown hover. |
| `--destructive` / `--destructive-foreground` | Ações destrutivas, alertas críticos e erros. | Botão de "Excluir", badges de status "Cancelado". |
| `--success` / `--success-foreground` | Confirmações positivas e estados de sucesso. | Toasts de êxito, badges de status "Pago/Ativo". |
| `--warning` / `--warning-foreground` | Alertas de atenção e pendências. | Badges de status "Pendente", avisos de vencimento. |

---

## 3. Escala de Espaçamento e Tipografia

- **Escala de Espaçamento Modular**: Utilizar a escala padrão Tailwind baseada em múltiplos de 4px (`p-2` = 8px, `p-4` = 16px, `p-6` = 24px, `p-8` = 32px).
- **Tipografia Escalonada**:
  - `text-2xl font-bold`: Título principal de página (Page Header).
  - `text-lg font-semibold`: Títulos de seções, cards e modais.
  - `text-sm font-medium`: Labels de formulários, cabeçalhos de tabela.
  - `text-sm text-foreground`: Texto de leitura padrão.
  - `text-xs text-muted-foreground`: Textos auxiliares, metadados e legendas.

---

## 4. Arredondamento (Border Radius) e Elevação

- **Radius Padronizado**:
  - `--radius-sm`: 4px (Tags, badges, inputs compactos).
  - `--radius-md`: 8px (Botões, inputs, dropdowns).
  - `--radius-lg`: 12px (Cards, modais, painéis).
  - `--radius-full`: 9999px (Avatares, status pills).
- **Sombras**: Utilizar `shadow-sm` para cards e `shadow-lg` para modais e popovers. Evitar sombras exageradas.

---

## 5. Suporte a Tema Claro e Escuro (Light & Dark Mode)

- **Light Mode por Padrão**: O modo claro deve ser calibrado com alto contraste e legibilidade.
- **Dark Mode Nativo**: Todos os tokens CSS devem possuir suas versões invertidas correspondentes em `.dark`, evitando que o texto fique ilegível ou que bordas desapareçam.
