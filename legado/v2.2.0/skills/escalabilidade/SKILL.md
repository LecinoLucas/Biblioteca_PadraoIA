---
name: escalabilidade
description: Aplicação de padrões de escalabilidade horizontal, arquitetura stateless e balanceamento de carga.
---

# Objetivo
Garantir que a aplicação possa escalar horizontalmente através de múltiplas instâncias sem conflito de estado em memória local.

# Quando Usar
- Preparação de aplicações para execução em clusters, containers ou atrás de Load Balancers.
- Otimização de vazão e eliminação de pontos únicos de contenção de recursos.

# Regras Específicas
- A aplicação backend deve ser 100% **stateless**.
- Proibido manter sessões, arquivos temporários de upload ou locks em memória local da instância.
- Utilizar Redis para rate limiting distribuído, sessões e chaves de lock.
- Conexões de banco devem utilizar connection pooler (ex: PgBouncer).

# Processo Passo a Passo
1. **Auditoria de Memória**: Verificar variáveis globais ou estados em memória local que impeçam réplicas.
2. **Desacoplamento de Storage**: Migrar uploads locais para buckets S3/Object Storage com links assinados.
3. **Configuração de Pools**: Dimensionar connection pool do banco proporcional ao número de instâncias.
4. **Validação de Concorrência**: Testar múltiplas requisições simultâneas distribuídas entre réplicas.

# Checklist de Verificação
- [ ] O backend não armazena estado de sessão em memória local?
- [ ] O balanceador de carga pode rotear requisições para qualquer instância sem falhas?
- [ ] Os uploads são salvos diretamente em armazenamento distribuído?

# Critérios de Conclusão
Aplicação pronta para escalabilidade horizontal elástica sem perda de integridade.
