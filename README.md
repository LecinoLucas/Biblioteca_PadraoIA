# Lucas Engineering Standard (LES) — v1.3.0

[![NPM Version](https://img.shields.io/npm/v/@lecinolucas/les.svg?color=blue)](https://www.npmjs.com/package/@lecinolucas/les)
[![Licença MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-green.svg)](./LICENSE)
[![AI-Ready](https://img.shields.io/badge/AI--Ready-AGENTS.md-orange.svg)](./AGENTS.md)
[![CLI](https://img.shields.io/badge/CLI-npx%20%40lecinolucas%2Fles-purple.svg)](./docs/cli.md)

---

## ⏱️ O que é o LES em 1 Minuto?

> **Lucas Engineering Standard (LES)** é um padrão profissional de engenharia de software e uma **CLI oficial** para desenvolvimento assistido por Inteligência Artificial (**Claude Code, OpenAI Codex, Antigravity, GitHub Copilot**), focado em arquitetura modular, segurança por padrão, alta performance, testes rigorosos, governança e evolução sustentável.

### 💡 Para que serve?
Hoje, toda vez que você inicia um projeto com uma IA, é preciso repetir as mesmas dezenas de instruções:
*"Use MVC", "Separe controllers de services", "Faça código limpo", "Adicione paginação", "Crie soft delete", "Não invente tabelas", "Padronize os erros em JSON", "Use shadcn/ui e Tailwind", "Escreva testes com Vitest"...*

O **LES resolve isso de vez**. Com um único comando:

```bash
npx @lecinolucas/les init
```

A CLI analisa seu projeto, identifica sua stack e cria os contratos de governança locais (`AGENTS.md`, `CLAUDE.md`, `docs/arquitetura.md`). A partir desse segundo, **qualquer IA que abrir o projeto já conhece exatamente todas as regras de engenharia**.

---

## ⚡ Início Rápido

Na pasta do seu projeto (novo ou existente), execute:

```bash
npx @lecinolucas/les init
```

```text
================================================================================
  Lucas Engineering Standard (LES) — CLI Oficial v1.3.0
  "Design for evolution, not for imaginary scale."
================================================================================

ℹ Analisando diretório: /meu-projeto
  Cenário Detectado: Projeto Novo (Greenfield)
  Linguagem / Runtime: TypeScript / Node.js
  Backend: Node.js (Fastify / Express)
  Frontend: React + Next.js + Tailwind CSS
  Banco / ORM: PostgreSQL (Prisma / Kysely)
  Módulos Mapeados: autenticacao, usuarios, faturamento, notificacoes
ℹ Gerando arquivos de governança do LES...
✔ Criado: AGENTS.md
✔ Criado: CLAUDE.md
✔ Criado: docs/arquitetura.md
✔ Criado: docs/decisoes/ (ADRs)

✔ Inicialização concluída com sucesso!
```

---

## 🔄 Como Funciona o Fluxo de Trabalho

```text
                 Lucas Engineering Standard (LES)
                                │
                        CLI Oficial / NPX
                                │
                                ▼
                       npx @lecinolucas/les init
                                │
                                ▼
                       seu projeto local
                                │
                ┌───────────────┴───────────────┐
                ▼                               ▼
            AGENTS.md                       CLAUDE.md
       (Contrato do Projeto)           (Ponto de Entrada)
                │                               │
                └───────────────┬───────────────┘
                                ▼
                   Claude Code / Codex / Antigravity
                                ▼
                   Desenvolvimento Consistente e Seguro
```

> [!NOTE]
> **O LES não precisa ser consultado inteiro a cada tarefa.** A inicialização transforma o padrão amplo do LES em regras específicas, enxutas e locais dentro do seu projeto.

---

## 🤖 Como Utilizar com Agentes de IA

### 1. Usando com Claude Code
```bash
cd meu-projeto
npx @lecinolucas/les init
claude
```
> O Claude Code lê automaticamente o `CLAUDE.md`, que o instrui a seguir as 21 seções do `AGENTS.md` como fonte de verdade para cada alteração.

### 2. Usando com OpenAI Codex / Copilot
```bash
cd meu-projeto
npx @lecinolucas/les init
```
> O arquivo `AGENTS.md` atua como a instrução mestra de contexto do workspace para Codex e GitHub Copilot.

### 3. Usando com Google Antigravity
> O Antigravity consome nativamente a skill [`skills/les-bootstrap/SKILL.md`](./skills/les-bootstrap/SKILL.md) e os prompts especializados presentes no repositório.

---

## 📁 Cenários de Uso

### Cenário A: Criando um Projeto Novo
```bash
mkdir clinica-saas
cd clinica-saas
npx @lecinolucas/les init
```
**Resultado**:
- Arquitetura: **Modular Monolith** (H1) com módulos `autenticacao`, `usuarios`, `faturamento`, `notificacoes`.
- Contrato de código em português para regras de domínio.
- Schemas tipados de DTOs, contrato canônico de erros JSON com `correlationId`.
- Setup para PostgreSQL com migrations versionadas.

### Cenário B: Aplicando em um Projeto Existente
```bash
cd sistema-legado-em-andamento
npx @lecinolucas/les init
```
**Resultado**:
- A CLI **NÃO** move pastas, não quebra código e não reescreve arquivos existentes.
- Mapeia os frameworks e módulos reais do projeto.
- Gera `AGENTS.md` e `docs/arquitetura.md` refletindo a arquitetura real e estabelecendo que novas features sigam as diretrizes do LES.

---

## 🏛️ Filosofia de Engenharia do LES

1. **Modular Monolith First**: Monólito modular como baseline para 90% dos sistemas; microservices apenas sob justificativa de métricas reais de produção.
2. **Design for Evolution, Not for Imaginary Scale**: Foco no Horizonte H1 (Agora), preparando as fronteiras para H2 (Crescimento) sem implementar complexidades prematuras de H3 (Escala).
3. **Performance by Evidence**: *Medir antes de otimizar*; paginação obrigatória, queries parametrizadas, eliminação de N+1 e cache com TTL.
4. **Security by Default**: Princípios *Deny-by-Default*, menor privilégio, tokens de curta duração + refresh rotativo e conformidade OWASP Top 10.
5. **AI Provider Agnostic**: Regras de negócio nunca acopladas a um fornecedor de IA; interface `ProvedorIA` desacoplada com fallback transparente.
6. **Governance by Design**: Decisões arquiteturais registradas como ADRs em `docs/decisoes/` e Definition of Done (DoD) com 15 critérios de qualidade.
7. **Avoid Overengineering**: Proibição de 도입 prematuro de Kafka, Kubernetes, Redis complexo ou microservices sem justificativa técnica objetiva.
8. **Code as Source of Truth**: Nomenclaturas em português claro para regras de domínio; termos tecnológicos universais preservados.

---

## 🚫 O que o LES NÃO É

- ❌ **NÃO é um framework** (você pode usar Express, Fastify, NestJS, FastAPI, Django, etc.).
- ❌ **NÃO é uma linguagem** (funciona com TypeScript, Python, Go, etc.).
- ❌ **NÃO obriga microservices** (prioriza Monólito Modular).
- ❌ **NÃO obriga Redis ou Kafka no Dia Zero**.
- ❌ **NÃO obriga Kubernetes**.
- ❌ **NÃO é acoplado a uma IA específica** (funciona com Claude, Gemini, GPT, etc.).

O LES é um **padrão de engenharia adaptável, rigoroso e pragmático**.

---

## 🥊 Exemplo Real: Antes vs Depois do LES

```text
ANTES DO LES:
Desenvolvedor inicia novo projeto e precisa digitar prompts gigantescos:
"IA, use padrão de camadas"
"IA, não coloque regra de negócio no controller"
"IA, use soft delete com deletedAt e deletedBy"
"IA, padronize as respostas de erro com sucesso, codigo e correlationId"
"IA, adicione paginação obrigatória"
"IA, não invente tabelas que não existem"
"IA, crie testes unitários com Vitest"
"IA, use shadcn/ui e Tailwind"
"IA, faça a interface tratar loading, error, empty e disabled"
... (e a IA frequentemente esquece metade das regras)

DEPOIS DO LES:
$ npx @lecinolucas/les init
✔ AGENTS.md criado
✔ CLAUDE.md criado
✔ docs/arquitetura.md criado

Desenvolvedor: "IA, crie o módulo de faturamento."
IA: Lê AGENTS.md e implementa automaticamente com todas as regras, camadas,
    segurança, testes, paginação e contrato de erro do padrão!
```

---

## 🗺️ Roadmap de Versões

- **v1.0**: Padrão Fundamental (18 docs técnicos, 17 skills, 7 prompts, templates).
- **v1.1**: Arquitetura Modular, Event-Driven, Idempotência, Resiliência, Multi-Tenant, Zero-Downtime Migrations e ADRs.
- **v1.2**: Bootstrap Skill (`skills/les-bootstrap/SKILL.md`) e desacoplamento de projetos.
- **v1.3 (Atual)**: **CLI Oficial (`@lecinolucas/les`)** com comando `init`, detecção inteligente de stack e testes automatizados.
- **v1.4**: Comando `audit` com análise estática de conformidade arquitetural e detecção de arquivos longos (> 500 linhas).
- **v1.5**: Comando `check` integrado como Quality Gate em pipelines de CI/CD.
- **v1.6**: Comando `update` com migrações não-destrutivas de governança entre versões do LES.

---

## 🛠️ Comandos da CLI Oficial

| Comando | Função |
| :--- | :--- |
| `npx @lecinolucas/les init` | Inicializa o LES adaptando as regras ao projeto atual. |
| `npx @lecinolucas/les init --yes` | Modo não interativo (para scripts e automação). |
| `npx @lecinolucas/les init --force` | Sobrescreve com criação de backups `.bak`. |
| `npx @lecinolucas/les init --ai` | Emite contexto estruturado JSON para LLMs. |
| `npx @lecinolucas/les audit` | Executa diagnóstico de conformidade do projeto. |
| `npx @lecinolucas/les check` | Quality Gate rápido de governança e segurança. |
| `npx @lecinolucas/les update` | Verifica e prepara atualizações de versão. |

---

## 📄 Licença

Distribuído sob a licença **MIT**. Consulte [`LICENSE`](./LICENSE) para mais detalhes.
