# Diretrizes de Feedback Visual e Mensagens ao Usuário

> **Padrão**: Lucas Engineering Standard (LES) — Frontend

---

## 1. A Regra de Ouro do Feedback

> **Toast confirma. Interface contextual explica.**

| Tipo de Mensagem | Componente Adequado | Exemplo |
| :--- | :--- | :--- |
| **Confirmação Transitória** | Toast (Sonner / Radix Toast) | `"Fatura emitida com sucesso!"` (Duração: 4s) |
| **Alerta Crítico / Bloqueante** | Alert / Banner fixo no topo | `"Sua assinatura expira em 3 dias. Atualize os dados de pagamento."` |
| **Erro de Validação em Campo** | Inline Error abaixo do input | `"O CNPJ informado é inválido."` |
| **Confirmação Destrutiva** | Alert Dialog com dupla confirmação | `"Excluir cliente? Esta ação removerá o registro da base."` |

---

## 2. Padrão de Diálogos de Confirmação Destrutiva

```text
┌────────────────────────────────────────────────────────┐
│ Excluir fatura #1234?                                  │
├────────────────────────────────────────────────────────┤
│ Tem certeza de que deseja excluir esta fatura?         │
│ Esta operação moverá o registro para a lixeira         │
│ e cancelará as cobranças associadas no gateway.        │
├────────────────────────────────────────────────────────┤
│                          [Cancelar] [Excluir Fatura]   │
│                                     (Botão Vermelho)   │
└────────────────────────────────────────────────────────┘
```
