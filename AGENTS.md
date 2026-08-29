# AGENTS.md — Contrato Normativo do Lucas Engineering Standard (LES)

> **Versão do LES**: 2.2.0  
> **Lema Central**: "Design for evolution, not for imaginary scale."  
> **Status**: Documento Normativo e Fonte Canônica de Verdade

Este documento é o contrato mestre para desenvolvedores e agentes de IA (Claude Code, OpenAI Codex, Antigravity, GitHub Copilot). Toda decisão de código, arquitetura, segurança e frontend deve obedecer a estas diretrizes.

---

## 1. Classificação das Regras do LES

O LES classifica seus padrões em três níveis de rigor operacional:

- **Nível A — Princípios Obrigatórios (Não Negociáveis)**: Simplicidade, segurança (*deny-by-default*, zero secrets), manutenibilidade, testabilidade, observabilidade mínima (logs com `correlationId`), separação de responsabilidades e arquivos < 300 linhas (máx 500).
- **Nível B — Padrões Preferenciais (Padrão com Exceção Justificada)**: Modular Monolith First, React + TypeScript (quando React for a stack), shadcn/ui como base visual, PostgreSQL relacional, migrations versionadas e soft delete contextual.
- **Nível C — Capacidades Opcionais / Condicionais (Somente com Problema Comprovado)**: Redis, Kafka, mensageria assíncrona, microsserviços, multi-tenant isolado, distributed locks, feature flags e circuit breaker. **Proibido adotar antecipadamente sem métricas reais.**

---

## 2. Horizontes H1 / H2 / H3 & Regra Anti-Overengineering

```text
H1 (Agora) ────────► Implementar somente o necessário para o requisito atual.
H2 (Crescimento) ──► Estabelecer fronteiras modulares que permitam evolução natural.
H3 (Escala) ───────► Registrar possibilidades de escala futura; NÃO implementar prematuramente.
```

> **Regra Canônica**: *"Preparar para evolução não significa implementar antecipadamente a solução de escala."*

---

## 3. LES Frontend Foundation & UX Standard
Toda interface de usuário deve seguir o [`docs/frontend.md`](./docs/frontend.md) e [`skills/les-frontend/SKILL.md`](./skills/les-frontend/SKILL.md):
- **Princípio Central**: *Novo Projeto = Aplicar a Fundação LES + Adaptar Identidade Visual + Implementar Regras de Negócio.*
- **Regra de Ouro**: *A interface deve mostrar somente o que ajuda o usuário a executar a tarefa atual.*
- **Hierarquia de Componentes**: Biblioteca existente (shadcn/ui) > Componente reutilizável > Composição > Componente de domínio > CSS custom.
- **Design Tokens**: Estilização estrita via variáveis CSS semânticas (`--primary`, `--muted`, `--card`, `--destructive`). Zero classes com valores arbitrários.
- **Os 9 Estados Obrigatórios**: Tratar Default, Loading (Skeleton), Success, Empty State, Error, Disabled, Readonly, Permission Denied e Offline.
- **Cadastro Contextual**: Seletores de entidades oferecem `[+ Cadastrar novo...]` com modal in-place e seleção automática sem perda de dados.
- **Valores Sensíveis**: Saldos financeiros e documentos mascarados por padrão (`R$ ••••••••`) com botão `Mostrar`.
- **Ações Contextuais**: Ações em tabelas agrupadas no menu `[⋮]`.
- **Matriz de Superfície**: Modal (ações curtas < 6 campos), Drawer lateral (detalhes/filtros), Página (fluxos longos/wizards/configurações).
- **Responsividade Real**: Mobile com Bottom Sheets e tabelas convertidas em Cards verticais.
- **Templates Executáveis**: Reutilizar templates de `templates/frontend/` (AppShell, DataTable, SelectContextual, MaskedValue, KpiCard).



---

## 4. Backend e Fronteiras Modulares
- Módulos em `src/modulos/<modulo>/` com contratos públicos exportados exclusivamente em `index.ts`.
- Módulos NUNCA acessam banco ou repositórios internos de outros módulos.
- Respostas de erro padronizadas no contrato canônico (`sucesso: false`, `codigo`, `mensagem`, `detalhes`, `correlationId`).

---

## 5. Banco de Dados e Migrations
- PostgreSQL relacional por padrão. Integridade referencial com Foreign Keys explícitas.
- Soft delete padronizado (`deletado_em`, `deletado_por`) com índices parciais `WHERE deletado_em IS NULL`.
- Zero-Downtime Migrations (*Expand & Contract*) em produção.

---

## 6. Segurança e Autenticação
- Princípios *Deny-by-Default* e Menor Privilegio.
- JWT Access Token curto (<= 15 min) + Refresh Token rotativo em cookie `HttpOnly`, `Secure`, `SameSite=Strict`.
- Hashing com Argon2id ou bcrypt (fator >= 12).
- Zero secrets no código.

---

## 7. Definition of Done (DoD)

Toda feature só é concluída após validar:
- [ ] Requisito de negócio e fluxo de usuário atendidos
- [ ] Hierarquia visual clara e sem poluição
- [ ] Separação de camadas respeitada e arquivos < 300 linhas (máx 500)
- [ ] Migrations reversíveis criadas
- [ ] Segurança e autorização no backend
- [ ] UX e Design System validados com os 9 estados tratados
- [ ] Cadastro contextual in-place e valores sensíveis protegidos
- [ ] Contrato canônico de erro aplicado
- [ ] Testes unitários/integração verdes
- [ ] Performance (sem N+1, com paginação e debounce)
- [ ] Observabilidade e logs com correlationId
- [ ] Build e CI aprovados
