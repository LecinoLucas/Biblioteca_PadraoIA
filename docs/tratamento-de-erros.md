# Diretrizes de Tratamento de Erros

> **Padrão**: Lucas Engineering Standard (LES)  
> **Versão**: 1.0.0

---

## 1. Contrato Canônico de Resposta de Erro

Todas as APIs construídas sob o LES DEVEM retornar respostas de erro estruturadas no formato unificado JSON:

```json
{
  "sucesso": false,
  "codigo": "RECURSO_NAO_ENCONTRADO",
  "mensagem": "O registro solicitado não foi localizado no sistema.",
  "detalhes": [
    {
      "campo": "faturaId",
      "erro": "Identificador não existente na base de dados."
    }
  ],
  "correlationId": "f47ac10b-58cc-4372-a567-0e02b2c3d479"
}
```

---

## 2. Catálogo de Códigos Canônicos

| Código de Erro | HTTP Status | Descrição |
| :--- | :--- | :--- |
| `REQUISICAO_INVALIDA` | 400 | Payload malformado ou parâmetros inválidos. |
| `VALIDACAO_FALHOU` | 400 / 422 | Falha em regras estruturais do schema/DTO. |
| `NAO_AUTENTICADO` | 401 | Credenciais ausentes, expiradas ou inválidas. |
| `ACESSO_NEGADO` | 403 | Usuário autenticado sem permissão para o recurso. |
| `RECURSO_NAO_ENCONTRADO` | 404 | Entidade solicitada não existe. |
| `CONFLITO_ESTADO` | 409 | Violação de unicidade ou conflito de estado de negócio. |
| `LIMITE_REQUISICOES_EXCEDIDO` | 429 | Rate limit atingido. |
| `SERVICO_EXTERNO_INDISPONIVEL`| 502 / 503 | Falha de comunicação com integração externa. |
| `ERRO_INTERNO_SERVIDOR` | 500 | Erro inesperado capturado pelo middleware global. |

---

## 3. Diretrizes para Frontend e Segurança

- **Decisão no Frontend por Código**: O frontend DEVE chavear suas mensagens e comportamentos de tela utilizando o campo `codigo`. Proibido fazer verificações baseadas em texto (`if (erro.message === '...')`).
- **Ocultação de Detalhes Internos**: Em ambiente de produção, o campo `detalhes` de erros 500 deve ser nulo e a `mensagem` deve ser genérica. Stack traces e queries SQL NUNCA devem ser expostos.
- **Rastreabilidade**: O `correlationId` retornado na resposta permite cruzar o erro do cliente com os logs estruturados no backend.
