# Diretrizes de Permissões na Interface (UI Permissions)

> **Padrão**: Lucas Engineering Standard (LES) — Frontend & UX 2.0

---

## 1. Princípio Fundamental de Segurança

> **"Esconder ou desabilitar botões no frontend é usabilidade (UX). A segurança verdadeira SEMPRE reside no backend."**

---

## 2. Padrão de Comportamento Visual

- **Ações de Criação/Edição**: Se o usuário não possui permissão (ex: `faturas.criar`), o botão primário `[+ Nova Fatura]` **NÃO DEVE** ser exibido.
- **Ações de Linha Contextuais**: Itens do menu `[⋮]` que o usuário não tem permissão para executar devem ser omitidos do menu.
- **Telas Restritas**: Se o usuário acessar uma URL direta sem permissão (`/configuracoes/permissoes`), renderizar o estado **`PERMISSION_DENIED`** com mensagem explicativa e botão para retornar ao início.
