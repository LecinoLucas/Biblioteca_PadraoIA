---
name: frontend
description: Construção de interfaces React, componentes acessíveis com shadcn/ui e Tailwind.
---

# Objetivo
Garantir o desenvolvimento de interfaces fluidas, responsivas, acessíveis e que tratem com perfeição todos os estados visuais.

# Quando Usar
- Criação de novas telas, modais, formulários ou componentes de UI.
- Ajustes de responsividade, estados de carregamento e acessibilidade.

# Regras Específicas
- Utilizar React, TypeScript e Tailwind CSS com componentes base shadcn/ui.
- Cobrir obrigatoriamente os 6 estados: Loading, Error, Empty, Success, Disabled, Default.
- O frontend deve tomar decisões baseado no `codigo` de erro da API, nunca comparando strings de mensagem.
- Suporte a telas Mobile (<640px), Tablet (640-1024px) e Desktop (>1024px).

# Processo Passo a Passo
1. **Verificação de Componentes Existentes**: Avaliar se componentes de `@/components/ui` atendem à demanda.
2. **Modelagem de Estado**: Definir hooks com React Query para consumo de dados e cache.
3. **Implementação do Layout**: Estruturar a tela com Tailwind e suporte responsivo.
4. **Tratamento de Estados**: Implementar skeletons de loading, empty states e tratamento de erro por código.
5. **Validação de Acessibilidade**: Testar navegação por teclado e leitor de tela (ARIA labels).

# Checklist de Verificação
- [ ] Existem componentes duplicados que poderiam ser reutilizados?
- [ ] Os 6 estados de interface estão devidamente implementados?
- [ ] O layout foi testado em visualizações mobile e desktop?
- [ ] A navegação por teclado funciona adequadamente em todos os elementos interativos?

# Critérios de Conclusão
Interface visualmente consistente, responsiva, acessível e totalmente integrada aos contratos de API.
