# @lecinolucas/les — CLI Oficial do Lucas Engineering Standard

A CLI oficial do **Lucas Engineering Standard (LES)** permite inicializar e governar qualquer projeto de software assistido por Inteligência Artificial (Claude Code, OpenAI Codex, Antigravity) em poucos segundos.

---

## 🚀 Início Rápido

Na raiz de qualquer projeto (novo ou existente), execute:

```bash
npx @lecinolucas/les init
```

A CLI analisa a stack, arquitetura e módulos e gera os arquivos essenciais de governança:
- `AGENTS.md` (Contrato normativo e fonte de verdade viva do projeto)
- `CLAUDE.md` (Ponto de entrada rápido para Claude Code)
- `docs/arquitetura.md` (Documentação da arquitetura real)
- `docs/decisoes/` (Diretório para registro de ADRs)
- `.les/manifest.json` (Manifesto de metadados da stack e versão do LES)


---

## 🛠️ Comandos Disponíveis

| Comando | Descrição |
| :--- | :--- |
| `npx @lecinolucas/les init` | Inicializa o LES adaptando os padrões à stack e módulos do projeto. |
| `npx @lecinolucas/les init --yes` | Inicialização não interativa (ideal para automação e CI). |
| `npx @lecinolucas/les init --ai` | Emite contexto estruturado JSON para consumo direto por agentes de IA. |
| `npx @lecinolucas/les audit` | Audita a conformidade do projeto com as diretrizes do LES. |
| `npx @lecinolucas/les check` | Quality Gate rápido de governança e segurança. |
| `npx @lecinolucas/les update` | Verifica e prepara atualizações não-destrutivas do padrão. |

---

## 📄 Licença
Distribuído sob licença MIT.
