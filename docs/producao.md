# Diretrizes de Prontidão para Produção (Production Readiness)

> **Padrão**: Lucas Engineering Standard (LES)  
> **Versão**: 1.0.0

---

## 1. Princípios 12-Factor App

A aplicação deve aderir aos 12 fatores fundamentais de modernidade e portabilidade de software:
1. **Base de Código Única**: Um repositório versionado, múltiplos deploys.
2. **Dependências Explícitas**: Declaradas em manifests e isoladas.
3. **Configurações no Ambiente**: Segredos e configs injetados via env vars.
4. **Serviços de Apoio como Recursos Anexados**: Bancos e caches acessados via URLs configuráveis.
5. **Build, Release e Run Estritamente Separados**.
6. **Processos Stateless**: Aplicação sem estado em disco local.
7. **Vínculo de Portas**: A aplicação exporta serviços vinculando-se a uma porta HTTP.
8. **Concorrência por Processos**: Escalar horizontalmente adicionando instâncias.
9. **Descartabilidade**: Inicialização rápida e encerramento gracioso (Graceful Shutdown).
10. **Paridade entre Dev e Prod**: Manter ambientes tão semelhantes quanto possível.
11. **Logs como Fluxos de Eventos**: Emitir logs para `stdout`/`stderr` em JSON.
12. **Processos Administrativos**: Rodar migrations como tarefas pontuais no deploy.

---

## 2. Rotinas de Backup, Restore e Rollback

- **Backups Automatizados**: Snapshots diários e logs de transações (WAL) para Point-in-Time Recovery (PITR).
- **Testes Periódicos de Restore**: Backups não testados equivalem a não ter backup.
- **Plano de Rollback Automatizado**: Em caso de falha de inicialização pós-deploy ou disparo de alertas críticos nos primeiros 5 minutos, a esteira de CI/CD deve reverter o tráfego para a versão anterior.
