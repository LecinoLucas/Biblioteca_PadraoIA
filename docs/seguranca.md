# Diretrizes de Segurança da Informação

> **Padrão**: Lucas Engineering Standard (LES)  
> **Versão**: 1.0.0

---

## 1. Princípios de Segurança (Secure by Design)

1. **Deny-by-Default (Negação por Padrão)**: Todo acesso é proibido até que haja uma regra explícita autorizando-o.
2. **Menor Privilégio**: Usuários, processos e serviços devem possuir estritamente as permissões mínimas necessárias.
3. **Defesa em Profundidade**: Validação em múltiplas camadas (borda, controller, service, banco).
4. **Não Confiar em Entradas**: Tratar todo input externo como potencialmente malicioso.

---

## 2. Prevenção ao OWASP Top 10

### 2.1 Injeção de Código e SQL Injection
- Proibido montar queries concatenando strings.
- Sempre utilizar parâmetros preparados no banco de dados.

### 2.2 Cross-Site Scripting (XSS)
- Sanitizar inputs ricos (HTML/Markdown) com bibliotecas consagradas (ex: DOMPurify).
- No frontend React, evitar `dangerouslySetInnerHTML`.

### 2.3 Cross-Site Request Forgery (CSRF)
- Utilizar cookies com flag `SameSite=Strict` ou `SameSite=Lax`.
- Implementar tokens CSRF para formulários tradicionais ou proteger APIs via cabeçalhos customizados (`Authorization: Bearer`).

### 2.4 Broken Object Level Authorization (BOLA / IDOR)
- Nunca acessar registros apenas pelo `id` enviado pelo cliente.
- Sempre validar o contexto de posse (`WHERE id = :id AND organizacao_id = :orgId`).

---

## 3. Gestão de Secrets e Variáveis de Ambiente

- **Proibição Absoluta**: NUNCA colocar credenciais, tokens de API, senhas ou certificados no código-fonte ou no controle de versão Git.
- **Arquivos `.env`**: O repositório deve conter apenas `.env.example` sem valores reais.
- **Injeção de Segredos**: Em produção, segredos devem ser injetados via Secrets Manager (AWS Secrets Manager, Vault, GCP Secret Manager) ou variáveis de ambiente do orquestrador.

---

## 4. Upload Seguro de Arquivos

- **Validação de Conteúdo Real (Magic Bytes)**: Nunca confiar apenas na extensão ou no cabeçalho `Content-Type` enviado pelo cliente.
- **Nomes de Arquivos Aleatórios**: Gerar UUID para o nome do arquivo gravado em disco ou bucket S3, impedindo Path Traversal.
- **Armazenamento Isolado**: Armazenar arquivos fora da raiz pública do servidor web (usar Object Storage como S3/MinIO com links assinados temporários).
