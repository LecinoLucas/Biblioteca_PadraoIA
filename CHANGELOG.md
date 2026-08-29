# Changelog

Todas as alterações notáveis neste projeto serão documentadas neste arquivo.

O formato é baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.0.0/),
e este projeto adere ao [Semantic Versioning (SemVer)](https://semver.org/lang/pt-BR/).

## [1.2.0] - 2026-08-29

### Adicionado
- **LES Bootstrap Skill Mestre (`skills/les-bootstrap/SKILL.md`)**:
  - Transformação do LES em uma skill autônoma de bootstrap para inicialização e adaptação de projetos novos ou existentes.
  - Mecanismo de inicialização adaptativa: gera `AGENTS.md` (com as 21 seções específicas), `CLAUDE.md` e `docs/arquitetura.md` personalizados para o projeto alvo.
  - Desacoplamento operacional: após o bootstrap, o projeto passa a seguir seus próprios arquivos locais como fonte de verdade, sem necessidade de consultar o repositório LES a cada tarefa.
  - Fluxos dedicados para **Projeto Novo** (análise de requisitos, módulos, stack e horizontes) e **Projeto Existente** (análise não-destrutiva de arquitetura e débitos técnicos).
- **Documentação de Uso do Bootstrap no README**:
  - Exemplos completos de inicialização para Node.js + React, Python + React e Projetos Legados/Existentes.
  - Atualização do diagrama de fluxo operacional da Bootstrap Skill.

---

## [1.1.0] - 2026-08-29

### Adicionado
- Arquitetura Modular Monolith como padrão com regras de fronteiras e contratos públicos.
- Princípio *Design for evolution, not for imaginary scale* e Horizontes de Arquitetura (H1, H2, H3).
- Arquitetura Orientada a Eventos (EDA) em `docs/eventos.md`.
- Idempotência (`idempotencyKey`) e Concorrência em `docs/idempotencia-e-concorrencia.md`.
- Multi-Tenant e Multiempresa em `docs/multi-tenant-e-multiempresa.md`.
- IA como Provider agnóstico em `docs/arquitetura-de-ia.md`.
- Escalabilidade Horizontal, Cache-Aside com TTL e Resiliência em `docs/escalabilidade-e-resiliencia.md`.
- Zero-Downtime Migrations (Expand & Contract) em `docs/banco-de-dados.md`.
- OpenTelemetry, métricas RED/USE e SLI/SLO/SLA em `docs/observabilidade.md`.
- FinOps, Feature Flags, Disaster Recovery e Definition of Done em `docs/governanca.md`.
- Sistema de ADRs com `TEMPLATE.md` e ADRs 001 a 003 em `docs/decisoes/`.
- 10 novas skills e 5 novos prompts de arquitetura e escalabilidade.

---

## [1.0.0] - 2026-08-29

### Adicionado
- Criação oficial do padrão Lucas Engineering Standard (LES).
- Documento mestre de governança para agentes de IA (`AGENTS.md`).
- 18 Manuais técnicos em `docs/`.
- 17 Skills operacionais em `skills/`.
- 7 Prompts padronizados em `prompts/`.
- Templates base em `templates/`.
- Licença pública MIT e `CONTRIBUTING.md`.
