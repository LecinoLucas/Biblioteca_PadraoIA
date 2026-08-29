# Diretrizes de Acessibilidade (a11y) e Inclusão

> **Padrão**: Lucas Engineering Standard (LES) — Frontend  
> **Conformidade**: WCAG 2.1 Nível AA

---

## 1. Navegação Completa por Teclado

- Toda funcionalidade disponível com mouse deve ser 100% operável via teclado:
  - `Tab`: Avança para o próximo elemento interativo.
  - `Shift + Tab`: Retorna para o elemento anterior.
  - `Enter` / `Espaço`: Aciona botões, links e caixas de seleção.
  - `Esc`: Fecha modais, drawers, menus dropdown e tooltips.
  - `Setas (↑ / ↓)`: Navega entre opções de dropdowns e abas.

---

## 2. Contraste e Leitores de Tela (ARIA)

- **Contraste de Cores**: Mínimo de 4.5:1 para texto normal e 3.0:1 para textos grandes e ícones funcionais.
- **Indicador de Foco Visível**: O contorno de foco (`focus-visible:ring-2`) nunca deve ser removido com `outline: none` sem um substituto visível.
- **Tags Semânticas**: Usar `<main>`, `<nav>`, `<header>`, `<aside>`, `<section>`, `<button>` em vez de `<div>` com onClick.
- **ARIA Labels**: Botões que contêm apenas ícones devem ter `aria-label="Editar registro"` e imagens devem conter `alt=""`.
