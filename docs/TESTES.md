# Padrão de testes (LES v3)

> Base: pesquisa de 02/12/2026 (fontes no fim) + o que quebrou na prática nos nossos sistemas. **Cobertura não prova qualidade de teste**: o gerador de sistema já mede isso (mutação, abaixo).

## 1. Estratégia: qual teste para quê
Não existe pirâmide ou troféu universal: depende de onde moram os erros. Para os nossos sistemas (API + site):

| Camada | Teste | Ferramenta (Node / Python) | Quando |
|---|---|---|---|
| Regra pura (validação, cálculo) | **unitário** + **de propriedade** (centenas de entradas geradas) | `node:test` + `fast-check` / `pytest` + `hypothesis` | sempre que há lógica |
| API | **de integração por HTTP** (rota → serviço → repositório, formato de erro, paginação) | `node:test` + `fetch` / `pytest` + `TestClient` | todo módulo (LES-19) |
| API | **de contrato** (nenhuma entrada derruba a API; todo erro segue o contrato) | `Schemathesis` lendo o OpenAPI (Python) | sistema com OpenAPI |
| Site | **de ponta a ponta** só das jornadas críticas, no navegador, com a API de verdade | `Playwright` | 5 a 10 testes, não mais |
| Site | **acessibilidade** (axe) em claro e escuro, computador e celular | `@axe-core/playwright` | em todo e2e de tela |
| Qualidade dos testes | **mutação** (injeta defeitos e vê se os testes percebem) | `Stryker` (Node) / `mutmut` (Python) | no CI do serviço e antes de release |
Base de tudo: análise estática (ESLint, ruff) rodando antes dos testes.

## 2. Regras (as que a máquina confere estão marcadas)
1. **Sem espera fixa** (`waitForTimeout`, `sleep`, `setTimeout`): espere a condição, com limite de tempo. **(LES-22)**
2. **Sem `.only` esquecido; `skip` só com motivo escrito.** **(LES-23)**
3. **Todo teste confere algo** (`assert`/`expect`): teste sem verificação só infla a cobertura. **(LES-24)**
4. **Locators por papel, rótulo e texto** (`getByRole`, `getByLabel`, `getByText`); CSS/XPath só em último caso. **(LES-25)**
5. **Todo módulo tem teste** e **todo sistema tem teste de ponta a ponta** no site. **(LES-19, LES-26)**
6. **Teste instável é bug**: ache a causa. Nada de repetir até passar (`retries: 0`), nada de pular para ficar verde.
7. **Independência:** cada teste cria o que precisa (nome único) e não depende de ordem nem de dado de outro teste; navegador novo por teste.
8. **Nome diz o comportamento**, em português: "nome curto devolve 422 em português", não "teste 3".
9. **Arrange, Act, Assert** em blocos visíveis; um motivo para falhar por teste.
10. **Erro de contrato testado em toda rota**: `{ success: false, message }` e `X-Request-Id`.
11. **Dinheiro, data e aleatório injetados**: relógio e sorteio não ficam escondidos dentro da regra, para o teste controlar.
12. **Bug corrigido ganha um teste** que falharia antes da correção.

## 3. Gates no CI (o que barra o merge)
- Lint (ESLint/ruff) → testes da API (Python: **cobertura mínima de 90%**) → **mutação** (Node: nota mínima 75%) → build do site → **e2e** (jornada, PWA offline, axe nos dois temas, computador e celular) → `node les/les-check.mjs`.
- **Cobertura alta com nota de mutação baixa = teste fraco.** No modelo do LES a primeira versão tinha 70% de nota; os testes foram reforçados até 86%.

## 4. O que o sistema gerado por `novo.mjs` já traz
- **API Node:** testes por HTTP (formato, UUID v7, 409/404/422, paginação), teste de **propriedade** (`fast-check`), testes dos schemas, **mutação** (`npm run test:mutacao`).
- **API Python:** testes por HTTP, tradução de erros, **cobertura mínima** e teste de **contrato** (Schemathesis).
- **Site:** `e2e/jornada.spec.js` (criar/buscar/editar/apagar, erro em português, tema, PWA offline, axe) em computador e celular, com a API real e `retries: 0`.

## 5. Para a IA
Antes de dizer que terminou: rode os testes **e mostre a saída**; diga o que **não** foi testado. Teste escrito depois do código deve **falhar se você estragar o código de propósito** (troque um `>` por `>=` e veja o teste cair): é a mutação, feita à mão.

## Fontes da pesquisa
- Estratégia (pirâmide x troféu): [web.dev — Pyramid or Crab?](https://web.dev/articles/ta-strategies), [Milan Jovanović](https://www.milanjovanovic.tech/blog/the-test-pyramid-is-a-lie-and-what-i-do-instead), [Smashing Magazine](https://www.smashingmagazine.com/2023/09/long-live-test-pyramid/).
- Playwright (locators, assertions que esperam, isolamento): [playwright.dev — Best Practices](https://playwright.dev/docs/best-practices).
- Mutação e testes gerados por IA: [Thoughtworks Radar](https://www.thoughtworks.com/en-cl/radar/techniques/mutation-testing), [Augment Code](https://www.augmentcode.com/guides/mutation-testing-ai-generated-code), [Atlassian](https://www.atlassian.com/blog/development/automating-mutation-coverage-with-ai) (relatos de prática, não estudos controlados).
- Contrato e propriedade: [Schemathesis](https://schemathesis.readthedocs.io/), [DZone](https://dzone.com/articles/schemathesis-property-based-testing-for-api-schema).
