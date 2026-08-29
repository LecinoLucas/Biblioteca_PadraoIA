---
name: les-frontend-foundation
description: Contrato mestre da Fundação Frontend do LES. Define a arquitetura visual empresarial, hierarquia de containers e o fluxo de raciocínio da IA antes de criar telas.
---

# LES Frontend Foundation — Contrato Mestre

> **Padrão**: Lucas Engineering Standard (LES) — Frontend Foundation 2.1  
> **Lema Normativo**: *"O sistema deve parecer que foi desenhado por uma única equipe de produto, mesmo quando centenas de telas e módulos forem desenvolvidos ao longo do tempo."*

---

## 1. Princípio Fundamental de Engenharia de UI

A IA ou desenvolvedor **NUNCA DEVE CRIAR UMA TELA ISOLADAMENTE**. Toda interface deve ser concebida como parte integrante de um ecossistema coerente:

$$\text{Novo Projeto / Tela} = \text{Fundação LES} + \text{Identidade Visual} + \text{Regras de Negócio}$$

---

## 2. Arquitetura Visual Obrigatória (Hierarquia Corporativa)

Toda aplicação corporativa segue rigorosamente o encadeamento:

```text
App Shell (Casca Global)
  └── Sidebar (Módulos de 1º nível)
       └── Header (Contexto da Empresa, Perfil, Busca ⌘K, Tema)
            └── Breadcrumb (Trilha hierárquica navegável)
                 └── Módulo (Domínio de negócio)
                      └── Aba (Visões principais)
                           └── Subaba (Agrupamentos específicos)
                                └── Conteúdo (Padrão de Página)
```

---

## 3. Matriz de Superfícies e Componentes (Quando usar o quê)

A IA deve escolher o container adequado para evitar fragmentação excessiva da interface:

| Elemento | Finalidade de Uso | Quando NÃO usar |
| :--- | :--- | :--- |
| **Página** | Fluxos completos, wizards, listagens principais e relatórios. | Ações de curta duração (< 6 campos). |
| **Seção** | Agrupamento lógico dentro de uma página (ex: "Dados Cadastrais"). | Divisões artificiais sem relação temática. |
| **Card** | KPIs, resumos métricos e blocos de conteúdo autônomos. | Encher a página com dezenas de cards sem foco. |
| **Tabela** | Conjuntos tabulares com paginação, busca e ordenação. | Dados puramente unidimensionais ou < 3 linhas. |
| **Drawer** | Detalhes aprofundados, logs de auditoria, filtros avançados. | Formulários de confirmação rápida de 2 campos. |
| **Modal** | Confirmações críticas, cadastros rápidos *in-place* (< 6 campos). | Fluxos longos de múltiplas etapas (usar Página). |
| **Popover** | Informações contextuais transitórias ao clique (ex: datepicker). | Menus complexos de navegação primária. |
| **Dropdown** | Seletores e menus contextuais de linha `[⋮]`. | Ações primárias de alta frequência. |
| **Tooltip** | Explicação concisa em hover para botões de ícone e KPIs. | Textos longos ou instruções essenciais de preenchimento. |
| **Tabs** | Alternância entre visões do mesmo contexto (`Geral`, `Permissões`). | Navegação entre módulos não correlacionados. |
| **Accordion** | FAQ, configurações secundárias e formulários expansíveis. | Informações críticas que devem estar sempre visíveis. |
| **Wizard** | Cadastros sequenciais complexos e fluxos lineares dependentes. | Formulários simples de etapa única. |
| **Command Menu** | Busca global e atalhos de teclado (`⌘K` / `Ctrl+K`). | Única forma de navegação do sistema. |
| **Toast** | Confirmação rápida de operações bem-sucedidas. | Notificação de erros graves bloqueantes. |
| **Alert** | Avisos contextuais inline que explicam *o que / por que / como agir*. | Mensagens efêmeras de sucesso. |
| **Empty State** | Telas e listas sem dados, orientando a primeira ação. | Apenas texto cinza ("Sem dados") sem botão de ação. |

---

## 4. Fluxo Mental Obrigatório da IA Antes de Criar Nova Tela

Antes de criar qualquer tela `.tsx`, a IA deve executar estruturadamente os seguintes **17 passos**:

1. **Entender o objetivo da tela**: Qual a necessidade e o problema de negócio que a tela resolve?
2. **Identificar módulo**: A qual módulo/domínio de negócio a tela pertence?
3. **Identificar aba**: Qual a aba principal dentro do módulo?
4. **Identificar subaba**: Existe necessidade de subaba ou visão interna?
5. **Identificar fluxo principal**: Qual é o caminho feliz operacional do usuário?
6. **Identificar permissões**: Quais permissões granulares de UI controlam a visibilidade e edição?
7. **Procurar componentes existentes**: Inspecionar shadcn/ui e componentes da Foundation.
8. **Definir estados da interface**: Cobrir Default, Loading (Skeleton), Success, Empty, Error, Disabled, Readonly, Permissão Negada e Offline.
9. **Definir responsividade**: Como a tela se adapta em Mobile (Cards/Bottom Sheets), Tablet e Desktop?
10. **Definir ações principais**: Destacar a ação primária no Page Header e agrupar secundárias em `[⋮]`.
11. **Definir feedback**: Toasts para sucesso efêmero, Alertas em 3 partes para erros.
12. **Definir dados necessários**: Definir schemas Zod, DTOs e tipagem TypeScript sem dados falsos em produção.
13. **Implementar**: Escrever código coeso, tipado, com limite < 300 linhas por arquivo (máx 500).
14. **Validar visualmente**: Conferir hierarquia, respiro, ausência de poluição e alinhamento de Design Tokens.
15. **Validar acessibilidade**: Navegação 100% por teclado, foco visível, contraste e ARIA labels.
16. **Validar performance**: Debounce de 300ms, sem re-renders desnecessários e com carregamento progressivo.
17. **Validar reutilização**: Garantir zero duplicação visual ou funcional no ecossistema.

