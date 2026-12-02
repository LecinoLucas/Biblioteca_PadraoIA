# Diretrizes de Integração e Entrega Contínua (CI/CD)

> **Padrão**: Lucas Engineering Standard (LES)  
> **Versão**: 1.0.0

---

## 1. Arquitetura da Pipeline de CI/CD

```text
[ Git Push / PR ]
       │
       ▼
 ┌──────────────┐
 │  1. LINT     │  (ESLint, Prettier, Black, Flake8)
 └──────┬───────┘
        ▼
 ┌──────────────┐
 │  2. SAST     │  (Trivy, npm audit, pip-audit, SonarQube)
 └──────┬───────┘
        ▼
 ┌──────────────┐
 │  3. TESTES   │  (Unitários, Integração com DB efêmero, Cobertura)
 └──────┬───────┘
        ▼
 ┌──────────────┐
 │  4. BUILD    │  (Docker Multi-stage, tag SemVer + Commit SHA)
 └──────┬───────┘
        ▼
 ┌──────────────┐
 │  5. DEPLOY   │  (Staging automático -> Smoke Tests -> Produção com aprovação)
 └──────────────┘
```

---

## 2. Regras Estritas de Pipeline

1. **Bloqueio de Merge**: Nenhum Pull Request pode ser mesclado se houver qualquer falha em Lint, Segurança ou Testes automatizados.
2. **Ambientes Isolados**: Desenvolvimento, Homologação (Staging) e Produção devem possuir bancos de dados e credenciais totalmente independentes.
3. **Execução de Migrations na Pipeline**: Migrações de banco devem ser executadas em etapa dedicada anterior ao chaveamento do novo código da aplicação.
