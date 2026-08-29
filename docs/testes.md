# Diretrizes de Testes e Garantia de Qualidade

> **Padrão**: Lucas Engineering Standard (LES)  
> **Versão**: 1.0.0

---

## 1. Pirâmide de Testes no LES

```text
         ▲
        / \     E2E (Playwright) — Fluxos Críticos Ponta a Ponta
       /         /─────\   Integração (Supertest/HTTPX + DB Teste) — APIs, Repositories
     /           /─────────\ Testes Unitários (Vitest/Pytest) — Regras de Negócio Puras
```

---

## 2. Ferramentas Padronizadas

### 2.1 Ecossistema TypeScript / Node.js & React
- **Testes Unitários & Integração**: [Vitest](https://vitest.dev/)
- **Componentes Frontend**: [Testing Library](https://testing-library.com/)
- **Testes de API**: [Supertest](https://github.com/ladjs/supertest)
- **Testes E2E**: [Playwright](https://playwright.dev/)

### 2.2 Ecossistema Python
- **Testes Unitários & Integração**: [Pytest](https://docs.pytest.org/)
- **Testes de API Assíncrona**: [HTTPX](https://www.python-httpx.org/)
- **Testes E2E**: [Playwright para Python](https://playwright.dev/python/)

### 2.3 Testes de Carga e Performance
- **Engine**: [k6](https://k6.io/) para simulação de carga, latência e concorrência.

---

## 3. Prioridades de Cobertura

1. **Regras de Negócio Críticas**: Cálculos financeiros, transições de estado de pedidos, emissão de documentos.
2. **Permissões e Segurança**: Garantir que usuários sem permissão recebam 403 e que filtros multi-tenant não vazem dados.
3. **Concorrência e Idempotência**: Testar execuções simultâneas de uma mesma ação para evitar race conditions.
4. **Tratamento de Exceções**: Garantir que falhas de integração ou banco resultem no contrato de erro padrão.
