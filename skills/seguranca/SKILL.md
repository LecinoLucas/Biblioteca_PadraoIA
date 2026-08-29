---
name: seguranca
description: Aplicação de práticas OWASP Top 10, sanitização e proteção de borda.
---

# Objetivo
Realizar revisões de segurança e aplicar defesas em profundidade contra vulnerabilidades web e de API.

# Quando Usar
- Durante auditorias de segurança, revisões de código e criação de novas interfaces/APIs.
- Configuração de cabeçalhos HTTP, CORS e uploads de arquivos.

# Regras Específicas
- Aplicar o princípio de Deny-by-Default em toda a aplicação.
- Nenhuma query SQL montada por concatenação de strings.
- Validação de upload por Magic Bytes reais e geração de nomes aleatórios UUID.
- Proibição estrita de credenciais e chaves fixadas no código-fonte.

# Processo Passo a Passo
1. **Análise de Superfície de Ataque**: Mapear entradas de usuário, parâmetros de URL e uploads.
2. **Sanitização e Validação**: Aplicar validação estrita de tipos e sanitização de HTML/Markdown.
3. **Verificação de Autorização de Objeto (BOLA)**: Garantir validação de tenant/propriedade em todas as queries.
4. **Configuração de Headers**: Aplicar HSTS, CSP, X-Frame-Options e X-Content-Type-Options.
5. **Auditoria de Dependências**: Executar ferramentas de SAST/SCA para verificar vulnerabilidades conhecidas.

# Checklist de Verificação
- [ ] Todas as queries de banco utilizam parâmetros preparados?
- [ ] As rotas validam autorização no nível do objeto (impedindo IDOR)?
- [ ] Arquivos enviados por upload são validados por magic bytes e salvos fora da raiz web?
- [ ] Não existem secrets ou tokens commitados no repositório?

# Critérios de Conclusão
Aplicação protegida contra as ameaças do OWASP Top 10 e validada por análise estática.
