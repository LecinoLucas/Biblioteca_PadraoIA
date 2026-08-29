# Diretrizes de Autenticação

> **Padrão**: Lucas Engineering Standard (LES)  
> **Versão**: 1.0.0

---

## 1. Arquitetura de Tokens e Sessões

O LES estabelece o modelo de **Access Token de Curta Duração + Refresh Token Rotativo**:

```text
[ Cliente ] ── (Credenciais) ──> [ Auth Controller ]
                                         │ (Valida credenciais)
[ Cliente ] <── (Access + Refresh) ──────┘
    │
    ├── Access Token: JWT (expira em 15 min), carregado na memória do cliente ou header.
    └── Refresh Token: Token opaco ou JWT (expira em 7 dias), armazenado em Cookie HttpOnly + Secure.
```

---

## 2. Rotação e Revogação de Refresh Tokens

- **Rotação Obrigatória**: A cada uso do Refresh Token para gerar um novo Access Token, o Refresh Token antigo é invalidado e um novo é emitido.
- **Detecção de Reuso Malicioso**: Se um Refresh Token já utilizado for apresentado novamente, todas as sessões ativas daquele usuário devem ser revogadas imediatamente (indicativo de token comprometido).
- **Revogação sob Demanda**: O usuário deve ter a opção de revogar sessões específicas ou encerrar todas as sessões conectadas.

---

## 3. Política de Senhas e Criptografia

- **Algoritmo de Hash**: Utilizar **Argon2id** (preferencial) ou **bcrypt** com fator de custo >= 12.
- **Regras de Complexidade de Senha**:
  - Mínimo de 8 caracteres (recomendado 12+).
  - Pelo menos 1 letra maiúscula, 1 minúscula, 1 número e 1 caractere especial.
  - Bloqueio de senhas comuns baseadas em dicionários de senhas vazadas.

---

## 4. Recuperação de Senha Segura

- **Token de Uso Único**: Tokens de recuperação devem possuir validade máxima de **15 minutos** e expirar após o primeiro uso.
- **Resposta Temporalmente Constante**: O endpoint de recuperação não deve revelar se o e-mail existe ou não no sistema (prevenção de User Enumeration). Retornar sempre mensagem neutra.

---

## 5. Proteção contra Ataques de Força Bruta

- Aplicar **Rate Limiting** estrito em todas as rotas de autenticação (`/login`, `/esqueci-minha-senha`, `/refresh`):
  - Limite máximo: 5 tentativas por minuto por IP/usuário.
  - Bloqueio progressivo com captcha ou delay incremental após falhas sucessivas.
