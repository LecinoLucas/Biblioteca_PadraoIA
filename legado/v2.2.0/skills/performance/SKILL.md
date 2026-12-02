---
name: performance
description: Diagnóstico, profiling de código, eliminação de N+1 e testes de carga com k6.
---

# Objetivo
Identificar e eliminar gargalos de performance no backend, banco de dados e frontend, validando com medições reais.

# Quando Usar
- Em endpoints com tempo de resposta acima de 200ms.
- Antes de grandes campanhas ou picos de tráfego esperados.
- Ao identificar consumo excessivo de memória ou CPU.

# Regras Específicas
- Sempre coletar métricas de base (baseline) antes de aplicar otimizações.
- Eliminar consultas N+1 utilizando `JOIN` ou batch loading.
- Garantir paginação obrigatória em todos os endpoints de listagem.
- Validar otimizações com testes de carga k6.

# Processo Passo a Passo
1. **Diagnóstico**: Analisar logs de query lenta e métricas de latência.
2. **Identificação do Gargalo**: Avaliar se o problema está em queries sem índice, N+1, serialização pesada ou bloqueio de I/O.
3. **Implementação da Otimização**: Ajustar consultas, adicionar índices ou implementar cache com TTL.
4. **Execução de Carga com k6**: Rodar script de teste de carga simulando concorrência.
5. **Comparação de Resultados**: Documentar o ganho percentual de latência e throughput.

# Checklist de Verificação
- [ ] Foi realizada uma medição antes e depois da alteração?
- [ ] Não há consultas N+1 remanescentes na rota otimizada?
- [ ] O cache possui política explícita de expiração (TTL) e invalidação?

# Critérios de Conclusão
Redução comprovada no tempo de resposta e capacidade de suportar a carga projetada.
