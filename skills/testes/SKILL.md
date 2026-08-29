---
name: testes
description: Criação e execução de testes unitários e de integração com Vitest/Pytest e Supertest.
---

# Objetivo
Garantir alta cobertura de código em regras críticas de negócio e validação integrada de rotas de API.

# Quando Usar
- Durante o desenvolvimento de novos serviços, controladores ou utilitários.
- Na correção de bugs (criando testes de regressão).

# Regras Específicas
- Testes unitários para regras de domínio em Services (rápidos e sem I/O real).
- Testes de integração para Controllers e Repositories com banco de dados em ambiente isolado.
- Nunca mascarar falhas de testes nem ignorar asserções essenciais.

# Processo Passo a Passo
1. **Cenários Felizes**: Escrever testes para as entradas válidas e resultados esperados.
2. **Cenários de Exceção**: Testar validações de schema, regras de negócio violadas e recursos não encontrados.
3. **Cenários de Permissão**: Testar acessos não autenticados (401) e sem permissão (403).
4. **Execução Automatizada**: Rodar a suíte localmente e garantir 100% de sucesso.

# Checklist de Verificação
- [ ] As regras críticas de cálculo e validação possuem testes unitários dedicados?
- [ ] Os endpoints possuem testes de integração validando status codes e contrato de erro?
- [ ] A suíte de testes executa de forma determinística sem flaky tests?

# Critérios de Conclusão
Suíte de testes executada com sucesso e cobrindo os caminhos críticos da funcionalidade.
