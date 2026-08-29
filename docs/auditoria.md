# Diretrizes de Auditoria e Logs de Alteração

> **Padrão**: Lucas Engineering Standard (LES)  
> **Versão**: 1.0.0

---

## 1. Objetivo da Trilha de Auditoria

Registrar de forma detalhada, imutável e estruturada todas as operações relevantes realizadas no sistema, permitindo responder: **Quem** fez, **Quando** fez, **Qual** ação executou, **Qual** recurso foi afetado, **Quais** foram as alterações de valores e **Qual** foi o contexto da requisição.

---

## 2. Estrutura Canônica do Registro de Auditoria

Todo evento auditável deve conter a seguinte estrutura JSON:

```json
{
  "id": "9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d",
  "autor_id": "usr_123456",
  "autor_tipo": "USUARIO",
  "timestamp": "2026-08-29T15:30:00.000Z",
  "acao": "EDITAR",
  "recurso": "faturas",
  "registro_id": "fat_789012",
  "valor_anterior": {
    "status": "PENDENTE",
    "valor_total": 1500.00
  },
  "valor_novo": {
    "status": "PAGO",
    "valor_total": 1500.00
  },
  "origem_ip": "192.0.2.1",
  "user_agent": "Mozilla/5.0 ...",
  "correlationId": "f47ac10b-58cc-4372-a567-0e02b2c3d479",
  "resultado": "SUCESSO"
}
```

---

## 3. Regras Críticas de Proteção de Dados

- **PROIBIDO REGISTRAR DADOS SENSÍVEIS**:
  - Senhas, hashes de senha e tokens.
  - Chaves de API e secrets.
  - Dados completos de cartão de crédito (CVV, número completo).
- **Imutabilidade**: A tabela/tópico de auditoria deve ser append-only (sem permissão de `UPDATE` ou `DELETE` para usuários normais ou aplicações).
- **Retenção**: Definir política de retenção legal (ex: 5 anos) com expurgo automatizado ou arquivamento em cold storage.
