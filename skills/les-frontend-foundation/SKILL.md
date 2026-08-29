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

## 4. Fluxo Mental Obrigatório da IA Antes de Escrever React

Antes de criar qualquer `.tsx`, a IA deve executar mentalmente o seguinte checklist de 16 passos:

1. **Entender o objetivo de negócio**: Qual dor do usuário esta tela resolve?
2. **Identificar Módulo**: A qual domínio de negócio a funcionalidade pertence?
3. **Identificar Aba & Subaba**: Onde a tela se encaixa na navegação referencial?
4. **Identificar o Fluxo Principal**: Qual a jornada ideal do operador?
5. **Identificar Permissões**: Quais papéis podem visualizar, criar, editar, excluir ou exportar?
6. **Procurar Componentes Existentes**: Consultar `components/ui/`, `components/forms/`, `components/tables/`.
7. **Definir Estados da Interface**: Cobrir os 9 estados (Default, Loading, Success, Empty, Error, Disabled, Readonly, Denied, Offline).
8. **Definir Responsividade**: Como se comporta em Mobile (Cards/Bottom Sheets), Tablet e Desktop?
9. **Definir Ação Primária**: Destacar o botão principal no Page Header; ações secundárias em `[⋮]`.
10. **Definir Feedback**: Toasts para sucesso, Alertas inline com 3 partes para erros.
11. **Definir Proteção de Dados**: Mascarar valores sensíveis (`R$ ••••••••`) com botão `Mostrar`.
12. **Definir Dados Necessários**: DTOs estritos, paginação obrigatória e sem mocks aleatórios em produção.
13. **Implementar em Arquivos Coesos**: Manter arquivos < 300 linhas (máx absoluto 500).
14. **Validar Visualmente**: Respiro, contraste, ausência de elementos decorativos inúteis.
15. **Validar Acessibilidade**: WCAG 2.1 AA, teclado 100%, foco visível e ARIA labels.
16. **Validar Performance**: Debounce de 300ms, sem re-renders inúteis e com Skeletons.
