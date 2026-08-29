---
name: banco-de-dados
description: Criação de migrations, modelagem relacional, índices e soft delete.
---

# Objetivo
Orientar a criação de esquemas de dados consistentes, eficientes e 100% versionados através de migrations.

# Quando Usar
- Criação ou alteração de tabelas, índices, constraints e relacionamentos.
- Implementação de regras de soft delete e otimização de queries.

# Regras Específicas
- Toda alteração de schema deve ser realizada via migration reversível.
- Integridade referencial mandatória através de Foreign Keys.
- Nomes de tabelas no plural e colunas em snake_case em português.
- Soft delete requer `deletado_em` / `deleted_at`, `deletado_por` / `deleted_by` e índices parciais `WHERE deletado_em IS NULL`.

# Processo Passo a Passo
1. **Modelagem do Esquema**: Definir tipos de dados, chaves primárias e relacionamentos.
2. **Criação da Migration**: Escrever funções `up` e `down` idempotentes.
3. **Definição de Índices**: Adicionar índices em FKs e colunas com filtros frequentes.
4. **Configuração de Soft Delete**: Adicionar colunas e índices parciais se aplicável.
5. **Validação Local**: Rodar migração, testar reversão e reaplicação.

# Checklist de Verificação
- [ ] Todas as Foreign Keys possuem constraints explícitas e índices?
- [ ] As colunas `criado_em` e `atualizado_em` estão presentes?
- [ ] A migration possui método de rollback funcional?
- [ ] Índices parciais foram criados para suportar soft delete?

# Critérios de Conclusão
Migration testada, schema normalizado e integridade referencial plenamente garantida.
