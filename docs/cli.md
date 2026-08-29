# Documentação da CLI Oficial: `@lecinolucas/les`

> **Pacote NPM**: `@lecinolucas/les`  
> **Comando Principal**: `npx @lecinolucas/les init`  
> **Versão**: 1.3.0  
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
Analisa o diretório do projeto, identifica o tipo (novo ou existente), detecta a stack e gera os 3 arquivos fundamentais de governança:
- `AGENTS.md`: Contrato normativo e fonte de verdade com as 21 seções canônicas.
- `CLAUDE.md`: Ponto de entrada enxuto para o Claude Code com fluxo de desenvolvimento de 9 passos.
- `docs/arquitetura.md`: Documentação técnica fiel da arquitetura real do projeto.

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

### 2.2 `audit` — Auditoria de Conformidade
Analisa a aderência do projeto aos padrões do LES e emite um relatório com índice de conformidade (0 a 100).

```bash
npx @lecinolucas/les audit
```

---

### 2.3 `check` — Quality Gate de Release
Executa uma verificação rápida dos pilares fundamentais (Arquitetura, Contratos, Segurança, ADRs).

```bash
npx @lecinolucas/les check
```

---

### 2.4 `update` — Verificação de Atualizações
Compara a versão do LES registrada em `AGENTS.md` com a versão mais recente da CLI, exibindo novidades e orientando a atualização não-destrutiva.

```bash
npx @lecinolucas/les update
```

---

## 3. Mecanismos de Segurança e Prevenção de Perda de Dados

- **Proteção contra Sobrescrita Destrutiva**: Se `AGENTS.md`, `CLAUDE.md` ou `docs/arquitetura.md` já existirem, a CLI cria backups com carimbo de data e hora (ex: `AGENTS.md.bak-2026-08-29T18-48-17Z`) antes de aplicar atualizações.
- **Detecção Não-Invasiva em Projetos Legados**: Em projetos existentes, a CLI nunca renomeia pastas nem refatora código automaticamente. Ela apenas documenta a arquitetura real e estabelece as regras para novas features.

---

## 4. Rastreabilidade e Versionamento

Todo projeto inicializado com a CLI registra no cabeçalho de seu `AGENTS.md`:
```markdown
> **LES_VERSION**: 1.3.0
```
Isso garante auditoria clara de qual versão do padrão governa aquele repositório.
