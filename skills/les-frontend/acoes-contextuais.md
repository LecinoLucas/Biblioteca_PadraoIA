# Diretrizes de Ações Contextuais e Menus `[⋮]`

> **Padrão**: Lucas Engineering Standard (LES) — Frontend & UX 2.0

---

## 1. Redução de Poluição Visual

Evite espalhar 4 ou 5 botões de texto em cada linha de uma tabela (`[Ver] [Editar] [Excluir] [PDF] [Copiar]`).

### 1.1 Padrão Recomendado
- **Ação Mais Frequente**: Botão ou link direto (ou clique na própria linha).
- **Ações Secundárias**: Agrupadas em um **Menu Contextual Dropdown (`[⋮]`)**:

```text
┌──────────────────────────────────────────────────────────┐
│ Hospital São Lucas   | R$ 4.500,00 | [Pendente] | [⋮]   │
├──────────────────────────────────────────────────┴───────┤
│                                   ┌────────────────────┐ │
│                                   │ 👁️ Ver Detalhes    │ │
│                                   │ ✏️ Editar Fatura   │ │
│                                   │ 📄 Gerar Boleto PDF│ │
│                                   │ 📋 Duplicar        │ │
│                                   ├────────────────────┤ │
│                                   │ 🗑️ Cancelar Fatura │ │
│                                   └────────────────────┘ │
└──────────────────────────────────────────────────────────┘
```

---

## 2. Requisitos de Acessibilidade
- Todo botão que contém apenas ícone (`[⋮]`, `[🔍]`, `[✕]`) DEVE conter `aria-label="Abrir menu de ações"` e tooltip em hover para usuários visuais.
