---
name: resiliencia
description: Aplicação de timeouts, retry com backoff e jitter, circuit breaker e bulkheads.
---

# Objetivo
Construir aplicações tolerantes a falhas transitórias e indisponibilidades de serviços externos sem efeito cascata.

# Quando Usar
- Em todas as integrações com APIs de terceiros, microserviços ou bancos de dados remotos.
- Na proteção contra saturação de conexões e indisponibilidades parciais.

# Regras Específicas
- Timeouts rígidos mandatórios em todas as conexões de rede (conexão <= 2s, leitura <= 5s).
- Retry deve sempre incluir **Exponential Backoff e Jitter** para evitar o efeito *Thundering Herd*.
- Circuit breaker deve abrir após 5 falhas consecutivas, com tempo de espera para recuperação (ex: 30s).
- Proibido executar retry infinito.

# Processo Passo a Passo
1. **Configuração de Timeouts**: Definir limites estritos no cliente HTTP/gRPC.
2. **Configuração de Retries**: Adicionar política de retry apenas para status HTTP 5xx e erros de rede transitórios.
3. **Implementação do Circuit Breaker**: Proteger rotas críticas contra sobrecarga quando o serviço estiver fora.
4. **Definição de Fallback Gracioso**: Retornar resposta degradada ou mensagem compreensível ao usuário.

# Checklist de Verificação
- [ ] Nenhuma chamada externa é executada sem timeout explícito?
- [ ] A política de retry adiciona variação aleatória (jitter) ao intervalo de espera?
- [ ] O Circuit Breaker impede chamadas contínuas quando o destino está indisponível?

# Critérios de Conclusão
Sistema protegido contra indisponibilidades externas e com isolamento de falhas comprovado.
