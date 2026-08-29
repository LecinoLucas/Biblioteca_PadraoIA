# Changelog

Todas as alterações notáveis neste projeto serão documentadas neste arquivo.

O formato é baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.0.0/),
e este projeto adere ao [Semantic Versioning (SemVer)](https://semver.org/lang/pt-BR/).

## [1.3.0] - 2026-08-29

### Adicionado
- **CLI Oficial `@lecinolucas/les`**:
  - Implementação completa em TypeScript no diretório `cli/` com pacote pronto para publicação no npm.
  - Comando `npx @lecinolucas/les init` para inicialização automática de governança em qualquer projeto.
  - Suporte às flags `--yes` (modo não-interativo), `--force` (com backup automático `.bak`) e `--ai` (emissão de contexto estruturado para agentes de IA).
  - Comandos preparados: `audit` (diagnóstico arquitetural), `check` (quality gate) e `update` (atualização não-destrutiva).
  - Analisadores inteligentes: `detector-projeto.ts` (Greenfield vs Adaptativo), `detector-stack.ts` (Node.js, React, Next.js, Python, FastAPI, Django, PostgreSQL, Prisma, etc.) e `analisador-estrutura.ts` (módulos e infra).
  - Geradores dedicados: `gerador-agents.ts` (com 21 seções canônicas e campo `LES_VERSION`), `gerador-claude.ts` e `gerador-arquitetura.ts`.
  - Suíte de testes automatizados da CLI (`cli/tests/runner.js`) cobrindo 5 cenários críticos com 100% de aprovação.
- **Documentação da CLI (`docs/cli.md`)**: Manual completo de instalação, comandos, flags, segurança e resolução de problemas.
- **Expansão do README Principal**: Redação focada em compreensão em menos de 1 minuto, exemplos reais Antes vs Depois, comparativo de agentes (Claude Code, Codex, Antigravity) e Roadmap oficial.

---

## [1.2.0] - 2026-08-29

### Adicionado
- **LES Bootstrap Skill Mestre (`skills/les-bootstrap/SKILL.md`)**:
  - Transformação do LES em uma skill autônoma de bootstrap para inicialização e adaptação de projetos novos ou existentes.
  - Desacoplamento operacional: o projeto passa a seguir seus próprios arquivos gerados como fonte de verdade.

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
