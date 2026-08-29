# As 11 Perguntas de UX Antes da Implementação

> **Padrão**: Lucas Engineering Standard (LES) — Frontend & UX 2.0

---

## 1. Questionário Obrigatório da IA

Antes de criar qualquer arquivo de página ou componente, a IA deve responder explicitamente:

1. **Quem é o usuário?** (Ex: Operador de caixa que precisa de velocidade, ou Diretor Financeiro que busca visão consolidada?)
2. **Qual é o objetivo principal da tela?** (Ex: Emitir uma fatura em menos de 30 segundos.)
3. **Qual é a ação primária destacada?** (Ex: `[+ Emitir Fatura]`.)
4. **Quais informações são essenciais na primeira dobra?** (Ex: Número, Cliente, Valor, Vencimento, Status.)
5. **Quais informações são secundárias e devem ficar em Drawer/Modal?** (Ex: Logs de auditoria, payload de webhook, histórico de cobrança.)
6. **Quais ações secundárias devem ser agrupadas no menu contextual `[⋮]`?** (Ex: Duplicar, Cancelar, Exportar PDF.)
7. **Quais permissões controlam essa tela?** (Ex: `faturas.visualizar`, `faturas.criar`, `faturas.cancelar`.)
8. **O que deve ser Modal?** (Operações rápidas de confirmação ou cadastro com < 6 campos.)
9. **O que deve ser Drawer lateral?** (Detalhamento completo do registro, histórico ou painel de filtros avançados.)
10. **O que deve ser uma Página dedicada?** (Fluxos complexos com múltiplas etapas ou wizards.)
11. **Quais componentes do Design System podem ser reutilizados?** (Ex: `DataTable`, `BadgeStatus`, `CurrencyInput`, `DrawerDetails`.)
