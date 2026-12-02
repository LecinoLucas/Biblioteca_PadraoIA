---
name: eventos
description: Implementação de eventos de domínio, eventos de integração, produtores e consumidores resilientes.
---

# Objetivo
Projetar e implementar fluxos de comunicação assíncrona orientada a eventos para desacoplar efeitos colaterais e integrações.

# Quando Usar
- Para processar ações assíncronas disparadas por mutações de negócio (ex: `PagamentoCriado`, `UsuarioCriado`).
- Na integração entre módulos de negócio com consistência eventual.

# Regras Específicas
- Todo evento deve utilizar o envelope padrão do LES (`id`, `nome`, `versao`, `timestamp`, `correlationId`, `dados`).
- Consumidores devem ser obrigatoriamente **idempotentes**.
- Falhas em consumidores devem utilizar retry com backoff e Dead-Letter Queue (DLQ).
- Não usar eventos para operações que exigem resposta síncrona imediata ao cliente.

# Processo Passo a Passo
1. **Definição do Evento**: Criar o schema do evento com nome no passado (ex: `FaturaPaga`).
2. **Implementação do Produtor**: Publicar o evento após a conclusão da transação de banco.
3. **Implementação do Consumidor**: Criar handler com verificação de idempotência e tratamento de erro.
4. **Configuração de Retry e DLQ**: Definir política de até 3 tentativas antes do envio para DLQ.

# Checklist de Verificação
- [ ] O envelope do evento contém o `correlationId` propagado?
- [ ] O consumidor trata execuções duplicadas sem gerar efeito colateral duplicado?
- [ ] Mensagens com erro persistente são direcionadas para a Dead-Letter Queue?

# Critérios de Conclusão
Fluxo de eventos operando com entrega confiável, rastreabilidade e idempotência garantida.
