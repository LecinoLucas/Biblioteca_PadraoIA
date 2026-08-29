---
name: ci-cd
description: Construção de pipelines automatizados de CI/CD para validação, build e deploy seguro.
---

# Objetivo
Automatizar a validação de código, testes de segurança, execução de suítes de testes e deploy contínuo com estratégias de rollback.

# Quando Usar
- Configuração inicial de pipelines de integração contínua (GitHub Actions, GitLab CI).
- Automação de releases e esteiras de entrega contínua.

# Regras Específicas
- Pipelines devem falhar imediatamente em caso de erro de Lint, SAST ou Testes.
- Credenciais e chaves de deploy devem ser gerenciadas via Secrets da plataforma de CI.
- Migrações de banco devem ser executadas em etapa dedicada antes da subida da nova versão.

# Processo Passo a Passo
1. **Estágio de Qualidade e Segurança**: Executar linter, checagem de tipos e auditoria de vulnerabilidades.
2. **Estágio de Testes**: Subir serviços de apoio temporários (ex: PostgreSQL em container de serviço) e rodar testes unitários e de integração.
3. **Estágio de Build**: Gerar a imagem Docker com tag SemVer e SHA do commit.
4. **Estágio de Deploy Staging**: Publicar no ambiente de homologação e rodar testes de fumaça (Smoke Tests).
5. **Estágio de Deploy Produção**: Atualizar produção com estratégia rolling ou blue/green.

# Checklist de Verificação
- [ ] A pipeline bloqueia merges caso algum teste ou checagem falhe?
- [ ] Os segredos de produção estão protegidos e não vazam em logs de build?
- [ ] A etapa de migrations é executada antes do tráfego ser roteado para o novo build?

# Critérios de Conclusão
Pipeline totalmente automatizada, rápida, confiável e com validações de segurança integradas.
