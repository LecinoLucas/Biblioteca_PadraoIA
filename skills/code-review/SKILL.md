---
name: code-review
description: Revisão rigorosa de código baseada nos padrões de arquitetura, segurança e performance do LES.
---

# Objetivo
Realizar revisões multidimensionais de Pull Requests para garantir aderência ao LES antes do merge.

# Quando Usar
- Durante a revisão de PRs ou antes de submeter código para a branch principal.
- Em revisões automatizadas conduzidas por agentes de IA.

# Regras Específicas
- Verificar se o código de negócio está integralmente em português.
- Garantir que Controllers não possuam regras de negócio.
- Validar se o contrato de erro canônico está sendo utilizado.
- Verificar a existência de testes unitários e de integração para novas regras.
- Garantir que arquivos não ultrapassem 500 linhas.

# Processo Passo a Passo
1. **Verificação de Escopo e Arquitetura**: O PR faz apenas o que foi proposto? As camadas estão respeitadas?
2. **Verificação de Segurança**: Há vulnerabilidades de injeção, falhas de autorização ou vazamento de segredos?
3. **Verificação de Performance**: Existem consultas sem índice ou risco de N+1?
4. **Verificação de Testes**: As novas funcionalidades possuem testes automatizados adequados?
5. **Emissão de Parecer**: Listar pontos positivos, correções obrigatórias e sugestões de melhoria.

# Checklist de Verificação
- [ ] Nomenclaturas de negócio estão em português idiomático?
- [ ] Não há consultas diretas a banco dentro de Controllers?
- [ ] Não há dependências ou bibliotecas desnecessárias introduzidas?
- [ ] Todas as novas tabelas possuem migrations reversíveis?

# Critérios de Conclusão
Parecer de code review documentado com aprovação fundamentada ou apontamento claro de ajustes necessários.
