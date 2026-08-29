# AGENTS.md — Contrato Normativo do Lucas Engineering Standard (LES)

> **Versão do LES**: 1.5.0  
> **Lema Central**: "Design for evolution, not for imaginary scale."  
> **Status**: Documento Normativo e Fonte Canônica de Verdade

Este documento é o contrato mestre para desenvolvedores e agentes de IA (Claude Code, OpenAI Codex, Antigravity, GitHub Copilot). Toda decisão de código, arquitetura, segurança e frontend deve obedecer a estas diretrizes.

---

## 1. Princípios Gerais de Engenharia
1. **Modular Monolith First**: Monólito modular como padrão (Horizonte H1). Proibido adotar complexidades de H3 (microservices prematuros) sem evidência de métricas de produção.
2. **Código em Português para Regras de Domínio**: Entidades (`Fatura`, `Paciente`, `Usuario`), métodos (`calcularTotal()`), tabelas (`deletado_em`) em português claro. Termos técnicos universais (`React`, `JWT`, `PostgreSQL`, `HTTP`) preservados.
3. **Limite de Arquivos**: Máximo 300 linhas por arquivo (máx absoluto 500).

---

## 2. Frontend & UX 2.0 Standard (LES Frontend)
Toda interface de usuário deve seguir o [`skills/les-frontend/SKILL.md`](./skills/les-frontend/SKILL.md):
- **Fluxo Obrigatório**: Pensar como um Product Designer antes de escrever React. Responder às 11 perguntas de UX.
- **Regra de Ouro**: *Não criar interface apenas para preencher espaço.*
- **Reutilização**: Reutilizar componentes do Design System (`components/ui/` com shadcn/ui e Tailwind).
- **Design Tokens**: Estilização estrita via variáveis CSS semânticas (`--primary`, `--muted`, `--card`, `--destructive`). Zero classes com valores arbitrários.
- **Os 9 Estados Obrigatórios**: Tratar Default, Loading (Skeleton), Success, Empty State, Error, Disabled, Readonly, Permission Denied e Offline/Unavailable.
- **Cadastro Contextual**: Seletores de entidades oferecem `[+ Cadastrar novo...]` com modal in-place e seleção automática após salvar sem perder dados já digitados.
- **Valores Sensíveis**: Saldos financeiros e documentos mascarados por padrão (`R$ ••••••`) com botão `Mostrar`.
- **Ações Contextuais**: Ações em tabelas agrupadas no menu `[⋮]`.
- **Matriz de Superfície**: Modal (ações curtas < 6 campos), Drawer lateral (detalhes/filtros), Página (fluxos longos/wizards).
- **Responsividade Real**: Mobile com Bottom Sheets e tabelas convertidas em Cards verticais.

---

## 3. Backend e Fronteiras Modulares
- Módulos em `src/modulos/<modulo>/` com contratos públicos exportados exclusivamente em `index.ts`.
- Módulos NUNCA acessam banco ou repositórios internos de outros módulos.
- Respostas de erro padronizadas no contrato canônico (`sucesso: false`, `codigo`, `mensagem`, `detalhes`, `correlationId`).

---

## 4. Banco de Dados e Migrations
- PostgreSQL relacional por padrão. Integridade referencial com Foreign Keys explícitas.
- Soft delete padronizado (`deletado_em`, `deletado_por`) com índices parciais `WHERE deletado_em IS NULL`.
- Zero-Downtime Migrations (*Expand & Contract*) em produção.

---

## 5. Segurança e Autenticação
- Princípios *Deny-by-Default* e Menor Privilegio.
- JWT Access Token curto (<= 15 min) + Refresh Token rotativo em cookie `HttpOnly`, `Secure`, `SameSite=Strict`.
- Hashing com Argon2id ou bcrypt (fator >= 12).
- Zero secrets no código.

---

## 6. Definition of Done (DoD)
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
