# {{NOME_DO_PROJETO}}

> Projeto desenvolvido sob as diretrizes do **Lucas Engineering Standard (LES)**.

---

## 🚀 Tecnologias

- **Backend**: Node.js / TypeScript (Express / Fastify) ou Python (FastAPI)
- **Frontend**: React + Next.js + Tailwind CSS + shadcn/ui
- **Banco de Dados**: PostgreSQL + Migrations versionadas
- **Testes**: Vitest / Pytest + Playwright
- **Containers**: Docker Multi-stage

---

## 🛠️ Como Executar o Projeto

### 1. Pré-requisitos
- Node.js >= 20 LTS ou Python >= 3.12
- Docker e Docker Compose

### 2. Configuração de Ambiente
```bash
cp env.example .env
# Edite as variáveis no arquivo .env se necessário
```

### 3. Inicialização dos Serviços de Apoio
```bash
docker-compose up -d
```

### 4. Execução de Migrations
```bash
npm run banco:migrar # ou python -m app.migracoes
```

### 5. Execução em Desenvolvimento
```bash
npm run dev
```

---

## 🧪 Testes Automatizados

```bash
# Testes Unitários e Integração
npm test

# Testes Ponta a Ponta (E2E)
npm run test:e2e
```
