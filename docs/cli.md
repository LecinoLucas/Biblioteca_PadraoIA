# Documentação da CLI Oficial: `@lecinolucas/les`

> **Pacote NPM**: `@lecinolucas/les`  
> **Comando Principal**: `npx @lecinolucas/les init`  
> **Versão**: 2.2.0  
> **Licença**: MIT

A CLI oficial do **Lucas Engineering Standard (LES)** permite inicializar, auditar e governar projetos de software orientados a IA sem exigir a leitura manual de todos os manuais técnicos do padrão.

---

## 1. Instalação e Execução

Você pode executar a CLI diretamente via `npx` (sem instalação prévia) ou instalá-la globalmente:

```bash
# Execução direta sob demanda (Recomendado)
npx @lecinolucas/les init

# Ou instalação global
npm install -g @lecinolucas/les
les init
```

---

## 2. Comandos Disponíveis

### 2.1 `init` — Inicialização de Governança
Analisa o diretório do projeto, identifica o tipo (novo ou existente), detecta a stack e gera os arquivos fundamentais de governança:
- `AGENTS.md`: Contrato normativo e fonte de verdade com as 21 seções canônicas.
- `CLAUDE.md`: Ponto de entrada enxuto para o Claude Code.
- `docs/arquitetura.md`: Documentação técnica fiel da arquitetura real do projeto.
- `docs/decisoes/`: Diretório para registro de ADRs.
- `.les/manifest.json`: Manifesto com metadados da stack, versão do LES e domínios identificados.

```bash
# Inicialização interativa padrão
npx @lecinolucas/les init

# Inicialização não-interativa (ideal para scripts e CI)
npx @lecinolucas/les init --yes

# Sobrescrever arquivos com criação de backups automáticos (.bak)
npx @lecinolucas/les init --force

# Emitir contexto estruturado JSON para consumo direto por agentes de IA
npx @lecinolucas/les init --ai
```

---

### 2.2 `audit` — Auditoria de Conformidade Arquitetural
Executa uma análise categorizada e transparente do repositório em 6 dimensões fundamentais:
1. Arquitetura & Modularidade
2. Banco de Dados & Migrations
3. Segurança & Autenticação
4. Frontend & UX Foundation
5. Testes & Qualidade
6. Governança & Decisões (ADRs)

> **Transparência**: O LES não emite scores artificiais (100/100). Pontos qualitativos são marcados com `[REVISÃO QUALITATIVA]` para validação assistida por humanos ou agentes de IA.

```bash
npx @lecinolucas/les audit
```

---

### 2.3 `check` — Quality Gate Determinístico
Executa uma verificação estritamente determinística de presença de arquivos obrigatórios, versão do padrão, isolamento de segredos (`.env` no `.gitignore`) e integridade do manifesto.

```bash
npx @lecinolucas/les check
```

---

### 2.4 `update` — Verificação de Atualizações
Compara a versão do LES registrada em `.les/manifest.json` ou `AGENTS.md` com a versão mais recente da CLI, orientando a atualização não-destrutiva com backup.

```bash
npx @lecinolucas/les update
```

---

## 3. Mecanismos de Segurança e Prevenção de Perda de Dados

- **Proteção contra Sobrescrita Destrutiva**: Se `AGENTS.md`, `CLAUDE.md` ou `docs/arquitetura.md` já existirem, a CLI cria backups com carimbo de data e hora (ex: `AGENTS.md.bak-2026-08-29T18-48-17Z`) antes de aplicar atualizações.
- **Detecção Não-Invasiva em Projetos Legados**: Em projetos existentes, a CLI nunca renomeia pastas nem refatora código automaticamente. Ela apenas documenta a arquitetura real e estabelece as regras para novas features.

---

## 4. Rastreabilidade e Versionamento

Todo projeto inicializado com a CLI registra em seu manifesto e cabeçalho do `AGENTS.md`:
```markdown
> **LES_VERSION**: 2.2.0
```
Isso garante auditoria clara de qual versão do padrão governa aquele repositório.

