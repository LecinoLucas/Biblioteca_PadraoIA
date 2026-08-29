# Diretrizes de Cadastro Contextual (In-Place Creation)

> **Padrão**: Lucas Engineering Standard (LES) — Frontend

---

## 1. O Problema da Quebra de Fluxo

Em sistemas tradicionais, quando um usuário está emitindo uma fatura e percebe que o cliente não está cadastrado, ele é obrigado a:
1. Abandonar o formulário da fatura (perdendo o que já preencheu).
2. Navegar até o módulo de clientes.
3. Cadastrar o cliente.
4. Voltar para a fatura e recomeçar tudo do zero.

---

## 2. O Padrão LES: Seleção + Criação In-Place

Em todo campo de seleção de entidades (`Cliente`, `Fornecedor`, `Produto`, `Categoria`, `Centro de Custo`), o componente deve oferecer a opção de cadastro rápido em modal contextual:

```text
┌──────────────────────────────────────────────────────────────┐
│ Cliente *                                                    │
│ ┌──────────────────────────────────────────────────────────┐ │
│ │ Buscar cliente por nome ou CPF/CNPJ...                 ▼ │ │
│ ├──────────────────────────────────────────────────────────┤ │
│ │ 🔍 Hospital São Lucas (CNPJ 12.345.678/0001-90)          │ │
│ │ 🔍 Clínica Bem Estar (CNPJ 98.765.432/0001-10)           │ │
│ ├──────────────────────────────────────────────────────────┤ │
│ │ ➕ [+ Cadastrar novo cliente]                            │ │
│ └──────────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────────┘
```

### 2.1 Fluxo Operacional
```text
Usuário clica em [+ Cadastrar novo cliente]
       │
       ▼
Abre Modal Rápido de Cadastro (In-Place)
       │
       ▼
Usuário preenche e salva o cliente com sucesso
       │
       ▼
Modal fecha automaticamente
       │
       ▼
O novo cliente criado é SELECIONADO AUTOMATICAMENTE no campo de origem
       │
       ▼
O usuário continua o preenchimento da fatura sem perder nenhum dado!
```

---

## 3. Governança e Permissões
- A opção `[+ Cadastrar novo...]` só deve ser exibida se o usuário autenticado possuir a permissão correspondente (ex: `cadastros.clientes.criar`).
- Se não possuir permissão, exibe apenas a lista de seleção normal.
