---
name: frontend
description: Construção de interfaces React, componentes acessíveis com shadcn/ui, Tailwind e padrão LES Frontend & UX 2.0.
---

# Objetivo
Garantir o desenvolvimento de interfaces fluidas, responsivas, acessíveis e que façam a IA pensar como um **Product Designer & Engenheiro Frontend Sênior antes de escrever React**.

> **Nota**: Para o padrão completo de Frontend & UX 2.0 com os 18 manuais modulares (App Shell, 11 perguntas de UX, cadastro contextual, proteção de valores sensíveis, dashboards, tabelas com debounce, etc.), consulte [`skills/les-frontend/SKILL.md`](../les-frontend/SKILL.md).

# Quando Usar
- Criação de novas telas, modais, formulários, dashboards ou componentes de UI.
- Ajustes de responsividade, estados de interface, acessibilidade (WCAG 2.1 AA) e performance.

# Regras Específicas
- **Regra de Ouro**: *Não criar interface apenas para preencher espaço.*
- Utilizar React, TypeScript e Tailwind CSS com componentes base shadcn/ui e variáveis semânticas.
- Cobrir obrigatoriamente os **9 estados de interface**: Default, Loading (Skeleton), Success, Empty, Error, Disabled, Readonly, Permission Denied, Offline/Unavailable.
- O frontend deve tomar decisões baseado no `codigo` de erro da API, nunca comparando strings de mensagem.
- Suporte a telas Mobile (<640px), Tablet (640-1024px) e Desktop (>1024px) desde a primeira entrega.

# Processo Passo a Passo
1. **11 Perguntas de UX**: Responder às 11 perguntas de Product Design antes de codificar.
2. **Reutilização de Primitivos**: Inspecionar `@/components/ui` (shadcn/ui) antes de criar componentes novos.
3. **Modelagem de Estado & Hooks**: Isolar chamadas assíncronas em custom hooks e serviços tipados.
4. **Implementação do Layout**: Estruturar Page Header, Filtros, Conteúdo e Paginação.
5. **Tratamento dos 9 Estados**: Implementar skeletons de loading, empty states, erro contextual e bloqueio por permissão.
6. **Validação de Acessibilidade & Responsividade**: Testar navegação 100% via teclado (`Tab`, `Esc`, `Enter`) e visualização mobile em cards verticais.

# Checklist de Verificação
- [ ] O fluxo de UX foi planejado antes do código?
- [ ] Os 9 estados de interface estão devidamente implementados?
- [ ] Componentes primitivos do shadcn/ui foram reutilizados?
- [ ] O layout foi testado em visualizações mobile, tablet e desktop?
- [ ] A navegação por teclado e acessibilidade (WCAG 2.1 AA) funcionam em todos os elementos interativos?

# Critérios de Conclusão
Interface visualmente consistente, responsiva, acessível, performática e aderente à Definition of Done (DoD) do LES.

