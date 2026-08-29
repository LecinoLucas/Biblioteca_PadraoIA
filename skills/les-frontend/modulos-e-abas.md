# Diretrizes de Organização de Módulos e Abas

> **Padrão**: Lucas Engineering Standard (LES) — Frontend

---

## 1. Agrupamento Coeso por Domínio de Negócio

Cada módulo empresarial deve concentrar todas as funcionalidades relacionadas ao seu domínio, organizadas em abas semânticas:

### Exemplo: Módulo Financeiro
```text
Módulo Financeiro
├── [Aba: Recebimentos]
│   ├── Visão Geral de Receitas
│   ├── Faturas Emitidas
│   └── Cobranças Pendentes
├── [Aba: Pagamentos]
│   ├── Contas a Pagar
│   ├── Comprovantes
│   └── Fornecedores
├── [Aba: Conciliação]
│   ├── Extratos Importados (OFX/Open Finance)
│   ├── Conciliação Automática
│   └── Divergências
└── [Aba: Relatórios]
    ├── DRE Gerencial
    └── Fluxo de Caixa Projetado
```

---

## 2. Persistência de Estado na URL

- Toda navegação de abas deve sincronizar seu estado com a URL (ex: `/financeiro/conciliacao?subaba=divergencias`).
- Isso permite que o usuário copie e compartilhe o link direto para a tela exata ou atualize a página sem perder o contexto.
