---
name: integracoes
description: Construção de clientes HTTP resilientes, circuit breaker, retry com backoff e webhooks.
---

# Objetivo
Integrar sistemas externos de forma segura e resiliente, tratando lentidões, indisponibilidades e garantindo idempotência.

# Quando Usar
- Conexão com gateways de pagamento, APIs de terceiros, serviços fiscais ou mensageria.
- Recebimento e processamento de webhooks externos.

# Regras Específicas
- Configurar timeouts rígidos em todas as requisições externas (conexão <= 2s, resposta <= 5s).
- Implementar retry com Exponential Backoff e Jitter para falhas transitórias.
- Enviar cabeçalho `Idempotency-Key` em operações de escrita/pagamento.
- Validar a assinatura de autenticidade (HMAC) de todos os webhooks recebidos.

# Processo Passo a Passo
1. **Definição do Contrato do Cliente**: Criar classe de serviço encapsulando a comunicação HTTP com a API externa.
2. **Configuração de Resiliência**: Adicionar interceptors de timeout, retry e circuit breaker.
3. **Implementação de Idempotência**: Gerar e persistir chaves únicas para requisições de pagamento ou mutação.
4. **Tratamento de Falhas**: Mapear erros externos para o contrato canônico de erro do LES.
5. **Webhook Handler**: Criar endpoint de webhook com validação de assinatura e processamento em fila.

# Checklist de Verificação
- [ ] Os timeouts de conexão e leitura estão configurados?
- [ ] A política de retry utiliza exponential backoff e jitter?
- [ ] A assinatura criptográfica dos webhooks está sendo validada?
- [ ] O webhook responde 200 OK imediatamente e processa o evento de forma assíncrona?

# Critérios de Conclusão
Integração externa estável, tolerante a falhas e protegida contra duplicidades.
