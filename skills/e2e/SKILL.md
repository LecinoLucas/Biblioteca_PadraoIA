---
name: e2e
description: Criação de testes de ponta a ponta com Playwright cobrindo fluxos críticos de usuário.
---

# Objetivo
Construir e manter testes E2E automatizados que simulem jornadas reais de usuário, garantindo a integridade dos fluxos essenciais de negócio.

# Quando Usar
- Para validar fluxos críticos: cadastro, autenticação, checkout, geração de relatórios.
- Antes de releases em produção para garantir que a interface e as APIs operam em harmonia.

# Regras Específicas
- Utilizar seletores acessíveis (`getByRole`, `getByLabel`, `getByPlaceholder`) em vez de XPath ou seletores frágeis de CSS.
- Manter testes independentes e isolados (sem compartilhamento de estado mutável entre testes).
- Executar testes em modo headless nos pipelines de CI/CD.

# Processo Passo a Passo
1. **Mapeamento da Jornada**: Definir as ações do usuário (login -> navegação -> preenchimento -> submissão -> validação de resultado).
2. **Criação do Cenário**: Escrever o arquivo de teste em Playwright com fixtures e page objects se necessário.
3. **Asserções de Interface**: Validar estados visuais, feedback de sucesso e redirecionamentos.
4. **Execução Local**: Rodar com `npx playwright test` e verificar relatórios em caso de falha.

# Checklist de Verificação
- [ ] O teste utiliza seletores baseados em acessibilidade (`getByRole`)?
- [ ] Os dados de teste são gerados dinamicamente ou limpos após a execução?
- [ ] O teste cobre cenários de sucesso e caminhos de validação de erro?

# Critérios de Conclusão
Suíte de testes E2E executando sem erros e validando integralmente o fluxo de negócio do usuário.
