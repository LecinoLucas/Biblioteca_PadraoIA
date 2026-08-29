---
name: governanca
description: Estruturação de permissões granulares, conformidade regulatória e compliance.
---

# Objetivo
Estabelecer controles de governança, conformidade com LGPD/GDPR e padronização da matriz de permissões.

# Quando Usar
- Criação de novos módulos que exijam controle de acesso por perfis.
- Definição de políticas de retenção de dados e conformidade regulatória.

# Regras Específicas
- Permissões sempre no formato canônico: `modulo.recurso.acao`.
- Controle de acesso validado obrigatoriamente no backend.
- Manter trilha de auditoria completa para mutações críticas.
- Prever procedimentos de anonimização e exclusão para conformidade com LGPD.

# Processo Passo a Passo
1. **Mapeamento de Ações do Módulo**: Listar todas as ações que requerem autorização (`visualizar`, `criar`, `editar`, `excluir`, `exportar`).
2. **Registro no Catálogo de Permissões**: Adicionar as chaves no enum/tabela central de permissões.
3. **Associação aos Perfis**: Configurar matriz de acesso para perfis padrão do sistema.
4. **Aplicação de Middlewares de Guarda**: Proteger as rotas correspondentes no backend.

# Checklist de Verificação
- [ ] As novas permissões seguem o padrão `modulo.recurso.acao`?
- [ ] O middleware de permissão retorna 403 Forbidden para acessos não autorizados?
- [ ] Alterações de dados sensíveis geram logs de auditoria estruturados?

# Critérios de Conclusão
Governança estabelecida, permissões mapeadas e controles de auditoria operacionais.
