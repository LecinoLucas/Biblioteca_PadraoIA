# Diretrizes de Responsividade e Adaptação Multi-Dispositivo

> **Padrão**: Lucas Engineering Standard (LES) — Frontend

---

## 1. Breakpoints Padronizados

- **Mobile**: `< 640px` (`sm`) — Navegação via Drawer inferior/lateral, tabelas transformadas em cards, botões de toque com altura mínima de 44px.
- **Tablet**: `640px a 1024px` (`md` / `lg`) — Sidebar colapsada em ícones, grades de 2 colunas.
- **Desktop**: `> 1024px` (`xl` / `2xl`) — Sidebar completa, tabelas multi-colunas e dashboards em grade de 3 ou 4 colunas.

---

## 2. Princípio da Adaptação Comportamental

Responsividade no LES não é simplesmente reduzir fontes ou adicionar scroll horizontal. É repensar o layout para a ergonomia do dispositivo:
- Em mobile, ações primárias devem ficar acessíveis com o polegar (Bottom Navigation ou Bottom Sheets).
- Modais em mobile devem se transformar em **Drawers que deslizam de baixo para cima (Bottom Sheets)**.
