# Diretrizes para Integrações Externas

> **Padrão**: Lucas Engineering Standard (LES)  
> **Versão**: 1.0.0

---

## 1. Premissa: Não Confiar na Disponibilidade Externa

Nenhum serviço externo de terceiros (gateways de pagamento, APIs de envio de e-mail, plataformas fiscais) deve ser considerado 100% confiável ou disponível. A aplicação deve ser resiliente a lentidões, quedas e falhas parciais.

---

## 2. Padrões Obrigatórios de Resiliência

### 2.1 Timeouts Rígidos
Toda chamada HTTP externa DEVE possuir timeout explícito configurado:
- Timeout de Conexão: máximo 2 segundos.
- Timeout de Leitura/Resposta: máximo 5 segundos.

### 2.2 Retry com Exponential Backoff e Jitter
- Para erros transitórios (status 502, 503, 504 ou timeout), executar no máximo 3 tentativas com intervalo exponencial aleatorizado (Jitter):
  $$	ext{espera} = 2^{	ext{tentativa}} 	imes 500	ext{ms} + 	ext{random}(0, 200	ext{ms})$$

### 2.3 Circuit Breaker
- Implementar Circuit Breaker para integrações críticas: após 5 falhas consecutivas, abrir o circuito imediatamente por 30 segundos, evitando saturação de conexões.

### 2.4 Chaves de Idempotência (`Idempotency-Key`)
- Em requisições de criação ou pagamento, enviar sempre um identificador único de idempotência no cabeçalho HTTP para evitar duplicidade em caso de timeout de rede com retry.

---

## 3. Validação e Segurança de Webhooks Recebidos

1. **Validação de Assinatura Criptográfica**: Verificar a assinatura HMAC (`X-Signature` / `X-Hub-Signature`) do provedor antes de processar o webhook.
2. **Processamento Assíncrono**: Responder imediatamente com `200 OK` após enfileirar o evento recebido para processamento em background.
