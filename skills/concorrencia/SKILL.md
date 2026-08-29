---
name: concorrencia
description: Tratamento de race conditions, bloqueio otimista, bloqueio pessimista e locks distribuídos.
---

# Objetivo
Prevenir condições de corrida (race conditions) e inconsistências em operações concorrentes de alta criticidade.

# Quando Usar
- Em operações financeiras (débito/crédito, transferências, saldos).
- Em reservas de recursos com estoque limitado (ingressos, agendamentos).
- Em rotinas de processamento concorrente de filas.

# Regras Específicas
- Usar **Optimistic Locking** (`versao` ou `atualizado_em`) como padrão para a maioria das entidades.
- Usar **Pessimistic Locking** (`SELECT FOR UPDATE`) para validações críticas imediatas dentro de transações curtas.
- Usar **Distributed Locks (Redis/Redlock)** apenas para sincronizar workers concorrentes entre instâncias.
- Transações com locks devem ser o mais rápidas possível para evitar contenção de conexões.

# Processo Passo a Passo
1. **Identificação do Ponto Crítico**: Mapear onde múltiplos acessos simultâneos podem gerar duplicidade.
2. **Escolha da Estratégia**: Selecionar entre bloqueio otimista (baixa colisão) ou pessimista (alta criticidade).
3. **Implementação da Query**: Adicionar controle de versão ou cláusula `FOR UPDATE`.
4. **Tratamento de Conflito**: Capturar falhas de versão e retornar erro canônico `CONFLITO_ESTADO` (409).

# Checklist de Verificação
- [ ] A entidade possui campo de versão para controle otimista?
- [ ] Transações com lock pessimista são finalizadas rapidamente com commit/rollback explícito?
- [ ] Conflitos de concorrência retornam resposta HTTP 409 estruturada?

# Critérios de Conclusão
Operações concorrentes executadas com integridade estrita e sem risco de double-spending ou race conditions.
