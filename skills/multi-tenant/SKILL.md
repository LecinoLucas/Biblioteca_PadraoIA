---
name: multi-tenant
description: Implementação de isolamento multi-tenant para SaaS e hierarquia multiempresa/multifilial.
---

# Objetivo
Garantir o isolamento seguro e performático de dados entre diferentes empresas clientes (tenants) e filiais.

# Quando Usar
- Desenvolvimento de sistemas SaaS multi-inquilino.
- Sistemas corporativos com estrutura de matriz e filiais independentes.

# Regras Específicas
- Para Shared DB / Shared Schema: Todas as queries de busca/escrita **DEVEM** conter o filtro `empresa_id` / `tenant_id`.
- Criar índices compostos incluindo `tenant_id` como primeira coluna para máxima performance.
- O contexto de tenant deve ser injetado na autenticação e validado em middleware no backend.
- Proibido confiar em `tenant_id` enviado no corpo da requisição pelo cliente.

# Processo Passo a Passo
1. **Identificação do Modelo de Isolamento**: Selecionar Shared Schema (padrão SaaS) ou Separate Schema/DB (Enterprise).
2. **Adição de Chaves de Isolamento**: Incluir `empresa_id` e `filial_id` nas tabelas do domínio.
3. **Middleware de Contexto**: Extrair o tenant do token JWT verificado e injetá-lo no escopo da requisição.
4. **Filtros Automáticos**: Aplicar escopo de tenant nos repositórios e queries de banco.

# Checklist de Verificação
- [ ] O tenant ativo é extraído do token autenticado e não de parâmetros abertos do usuário?
- [ ] Todas as consultas a dados restritos incluem o filtro de tenant?
- [ ] Índices de banco consideram a coluna `tenant_id` para eficiência de busca?

# Critérios de Conclusão
Isolamento multi-tenant plenamente funcional e sem risco de vazamento de dados entre empresas.
