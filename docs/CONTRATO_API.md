# Contrato da API (padrão Alphamen v1)

> Vale para a API de todo sistema (decisão `decisoes/0009`). É o formato que o **Painel Control já usa**; os outros sistemas passam a segui-lo.

## Cabeçalhos
- Toda resposta tem **`X-Request-Id`** (o servidor aceita o do cliente ou cria um UUID) e o mesmo identificador aparece em **todo log** da requisição.

## Sucesso
```json
{ "success": true, "data": { } }
```
- Sem dados a devolver: `{ "success": true }`. Mensagem opcional: `{ "success": true, "message": "Senha atualizada com sucesso." }`.
- Efeitos colaterais que o cliente precisa saber vão em campo próprio ao lado de `data` (ex.: `sync` no painel).

## Lista com paginação
Pedido: `?page=1&pageSize=50` (`pageSize` padrão 50, **máximo 100**).
```json
{
  "success": true,
  "data": {
    "items": [ ],
    "pagination": { "page": 1, "pageSize": 50, "total": 120, "totalPages": 3 }
  }
}
```
Filtros e ordenação por parâmetros de busca (`?q=`, `?status=`); o front-end guarda os filtros na URL.

## Erro
```json
{ "success": false, "message": "Texto em português, pronto para mostrar ao usuário." }
```
| Situação | Status |
|---|---|
| Não autenticado / sessão expirada | 401 |
| Sem permissão | 403 |
| Não encontrado | 404 (a mesma resposta para "não existe" e "sem acesso", para não revelar existência) |
| Conflito (ex.: CNPJ já cadastrado) | 409 |
| Dados inválidos | 422 (a `message` traz o **primeiro** problema) |
| Rota que não existe | 404 `{ "success": false, "message": "Endereço não encontrado." }` |
| Corpo que não é JSON válido | 422 |
| Corpo grande demais | 413 |
| Excesso de requisições | 429 |
| Erro interno | 500, com `requestId` no corpo: `{ "success": false, "message": "Erro interno ...", "requestId": "..." }` |

Campos opcionais, quando fizerem falta: `code` (texto estável para o cliente decidir, ex.: `LIMITE_DE_PRODUTOS`) e `details` (lista de problemas por campo). Quem ainda não os usa não precisa inventá-los.

## Dinheiro, datas e IDs
- Dinheiro em **centavos inteiros** (`monthlyPriceCents`); datas em ISO 8601 UTC; IDs conforme `decisoes/0006`.

## Compatibilidade (catálogo)
O catálogo hoje responde erro como `{ "error": "..." }`. Durante a transição ele devolve **os dois** (`success`/`message` e `error`); o formato antigo só sai depois que as telas migrarem. Cada sistema tem um **teste de contrato** que prova o formato.

## Avisos entre sistemas (webhook)
Ver `CONTRATO_SISTEMAS.md`. Resumo: HMAC V2 sobre `<horário>.<corpo>` (tolerância ±5 min), `eventId` para idempotência, eventos antigos descartados.
