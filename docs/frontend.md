# Diretrizes para Desenvolvimento Frontend

> **Padrão**: Lucas Engineering Standard (LES)  
> **Versão**: 1.0.0

---

## 1. Stack Tecnológica de Referência

- **Framework**: React / Next.js com TypeScript em modo estrito (`strict: true`).
- **Estilização**: Tailwind CSS com uso estruturado de design tokens e classes utilitárias.
- **Componentes Base**: shadcn/ui e Radix UI (componentes acessíveis e não estilizados rigidamente).
- **Gerenciamento de Estado**:
  - *Estado de Servidor*: React Query / TanStack Query (para cache de APIs, paginação e mutações).
  - *Estado Global de UI*: Zustand ou React Context para estados visuais locais.
  - *Formulários*: React Hook Form com validação Zod.

---

## 2. Reutilização de Componentes e Design System

- **Catálogo Primeiro**: Antes de criar qualquer novo componente visual, o desenvolvedor ou agente deve verificar a existência de um componente similar em `@/components/ui`.
- **Proibição de Duplicação**: Botões, caixas de diálogo, inputs, tabelas e cards não devem ser recriados do zero em páginas isoladas.
- **Modularidade**: Componentes de tela devem ser montados a partir de blocos primitivos reutilizáveis.

---

## 3. Os 6 Estados de Interface Obrigatórios

Toda tela, formulário ou lista DEVE tratar de forma explícita e elegante os seguintes estados:

| Estado | Descrição e Diretriz de UX |
| :--- | :--- |
| **1. Carregando (Loading)** | Exibir Skeleton Loaders proporcionais ao layout final. Evitar spinners de tela inteira que bloqueiem navegação. |
| **2. Erro (Error)** | Apresentar mensagem compreensível ao usuário, com botão de retry ou ação corretiva. |
| **3. Vazio (Empty State)** | Quando não houver dados, exibir ilustração ou ícone, texto explicativo e botão de ação primária (ex: "Criar Primeiro Registro"). |
| **4. Sucesso (Success)** | Notificação clara após ações do usuário (Toasts, banners ou redirecionamentos com feedback). |
| **5. Desabilitado (Disabled)** | Elementos em processamento devem ser desabilitados visual e funcionalmente, impedindo cliques repetidos. |
| **6. Padrão (Default)** | Interface pronta para interação do usuário. |

---

## 4. Responsividade e Acessibilidade (a11y)

- **Mobile First**: Desenvolva pensando em telas pequenas (< 640px) e expanda progressivamente (`md:`, `lg:`, `xl:`).
- **Acessibilidade WCAG 2.1 AA**:
  - Toda imagem deve conter atributo `alt` descritivo.
  - Botões de ícone devem possuir `aria-label`.
  - Formulários devem associar labels aos inputs correspondentes (`htmlFor`).
  - Navegação por teclado completa (`Tab`, `Shift+Tab`, `Enter`, `Esc` para fechar modais).
  - Contraste de cores mínimo de 4.5:1 para texto normal.
