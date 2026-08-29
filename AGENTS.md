# AGENTS.md — Contrato Normativo do Lucas Engineering Standard (LES)

> **Versão do LES**: 1.4.0  
> **Lema Central**: "Design for evolution, not for imaginary scale."  
> **Status**: Documento Normativo e Fonte Canônica de Verdade

Este documento é o contrato mestre para desenvolvedores e agentes de IA (Claude Code, OpenAI Codex, Antigravity, GitHub Copilot). Toda decisão de código, arquitetura, segurança e frontend deve obedecer a estas diretrizes.

---

## 1. Princípios Gerais de Engenharia
1. **Modular Monolith First**: Monólito modular como padrão (Horizonte H1). Proibido adotar complexidades de H3 (microservices prematuros) sem evidência de métricas de produção.
2. **Código em Português para Regras de Domínio**: Entidades (`Fatura`, `Paciente`, `Usuario`), métodos (`calcularTotal()`), tabelas (`deletado_em`) em português claro. Termos técnicos universais (`React`, `JWT`, `PostgreSQL`, `HTTP`) preservados.
3. **Limite de Arquivos**: Máximo 300 linhas por arquivo (máx absoluto 500).

---

## 2. Frontend & UX Standard (LES Frontend)
Toda interface de usuário deve seguir estritamente o [`skills/les-frontend/SKILL.md`](./skills/les-frontend/SKILL.md):
- **Reutilização**: Proibido duplicar componentes primitivos. Reutilizar componentes do Design System (`@/components/ui` com shadcn/ui e Tailwind).
- **Design Tokens**: Estilização estrita via variáveis CSS semânticas (`--primary`, `--muted`, `--card`, `--destructive`). Zero valores arbitrários.
- **Os 8 Estados Obrigatórios**: Toda tela/tabela trata Default, Loading (Skeleton), Success, Empty State, Error, Disabled, Readonly e Permission Denied.
- **Cadastro Contextual**: Seletores de entidades oferecem `[+ Cadastrar novo...]` com modal in-place e seleção automática após salvar.
- **Valores Sensíveis**: Saldos financeiros e documentos mascarados por padrão (`R$ ••••••`) com botão `Mostrar`.
- **Ações Contextuais**: Ações em tabelas agrupadas no menu `[⋮]`.
- **Validação de Formulários**: React Hook Form + Zod com mensagens explicativas em 3 partes (*o que / por que / como resolver*).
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
- Princípios *Deny-by-Default* e Menor Privilégio.
- JWT Access Token curto (<= 15 min) + Refresh Token rotativo em cookie `HttpOnly`, `Secure`, `SameSite=Strict`.
- Hashing com Argon2id ou bcrypt (fator >= 12).
- Zero secrets no código.

---

## 6. Definition of Done (DoD)
Toda feature só é concluída após validar:
- [ ] Requisito de negócio atendido
- [ ] Separação de camadas respeitada e arquivos < 500 linhas
- [ ] Migrations reversíveis criadas
- [ ] Segurança e autorização no backend
- [ ] UX e Design System validados com os 8 estados tratados
- [ ] Contrato canônico de erro aplicado
- [ ] Testes unitários/integração verdes
- [ ] Performance (sem N+1, com paginação e debounce)
- [ ] Observabilidade e logs com correlationId
- [ ] Build e CI aprovados
