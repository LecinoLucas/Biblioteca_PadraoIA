# Diretrizes para Exibição e Ocultação de Valores Sensíveis

> **Padrão**: Lucas Engineering Standard (LES) — Frontend

---

## 1. Princípio da Privacidade Visual

Em ambientes corporativos ou atendimentos presenciais, informações financeiras, dados bancários e documentos pessoais não devem ficar expostos inadvertidamente para pessoas ao redor da tela.

---

## 2. Padrão de Mascaramento com Alternância Visual

O sistema deve disponibilizar um controle global ou local para alternar entre visualização oculta e revelada:

### 2.1 Estado Oculto (Padrão Recomendável para Finanças)
```text
┌──────────────────────────────────────┐
│ Saldo Disponível       [👁️ Mostrar] │
│ R$ ••••••••                          │
└──────────────────────────────────────┘
```

### 2.2 Estado Revelado
```text
┌──────────────────────────────────────┐
│ Saldo Disponível       [🙈 Ocultar] │
│ R$ 1.450.280,50                      │
└──────────────────────────────────────┘
```

---

## 3. Escopo de Aplicação
- Saldos de contas e faturamentos em Dashboards.
- Valores totais em tabelas de extrato e conciliação.
- Dados de cartões (exibir apenas os últimos 4 dígitos: `•••• 4321`).
- Documentos de identificação (exibir CPF/CNPJ com máscara parcial: `123.•••.•••-45`).
- A preferência do usuário (mostrar/ocultar) deve ser salva no `localStorage` para persistir entre sessões.
