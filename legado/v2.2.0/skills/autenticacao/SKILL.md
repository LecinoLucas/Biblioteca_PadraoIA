---
name: autenticacao
description: Implementação de login, emissão e rotação de tokens, sessões e MFA.
---

# Objetivo
Garantir uma camada de autenticação robusta, segura contra sequestro de sessão e ataques de força bruta.

# Quando Usar
- Criação ou manutenção de fluxos de login, logout, refresh token, recuperação de senha e MFA.
- Implementação de controle de sessões ativas e revogação.

# Regras Específicas
- Access Tokens de curta duração (max 15 min) e Refresh Tokens rotativos (max 7 dias).
- Armazenar Refresh Tokens em cookies `HttpOnly`, `Secure`, `SameSite=Strict`.
- Detecção de reuso de Refresh Token deve revogar todas as sessões do usuário.
- Hashes de senha exclusivamente com **Argon2id** ou **bcrypt** (fator >= 12).
- Rate limit estrito em todas as rotas de auth.

# Processo Passo a Passo
1. **Definição dos Endpoints**: Configurar `/login`, `/logout`, `/refresh`, `/recuperar-senha`.
2. **Hashing e Validação**: Implementar comparação segura de senhas em tempo constante.
3. **Gestão de Sessão**: Persistir metadados de sessão para possibilitar revogação granular.
4. **Configuração de Cookies**: Definir flags de segurança nos cabeçalhos `Set-Cookie`.
5. **Proteção contra Brute-Force**: Configurar middleware de rate limiting na rota.

# Checklist de Verificação
- [ ] As senhas estão sendo armazenadas com hash Argon2id/bcrypt?
- [ ] Os cookies de autenticação possuem as flags HttpOnly e Secure ativas?
- [ ] A rotação de refresh token revoga o token anterior a cada uso?
- [ ] O rate limiting está ativo e bloqueia abusos?

# Critérios de Conclusão
Fluxo de autenticação seguro, resiliente e testado contra cenários de reuso e ataques de força bruta.
