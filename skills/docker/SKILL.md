---
name: docker
description: Criação de Dockerfiles multi-stage, otimização de imagens e docker-compose.
---

# Objetivo
Padronizar a conteinerização de aplicações, garantindo imagens leves, seguras, sem privilégios de root e ambientes locais reproduzíveis.

# Quando Usar
- Configuração de novos ambientes de desenvolvimento ou deploy.
- Otimização de tamanho e segurança de imagens Docker de produção.

# Regras Específicas
- Utilizar builds multi-stage para separar compilação/dependências de desenvolvimento do runtime final.
- Nunca executar containers de produção como usuário `root` (criar usuário não privilegiado `appuser`).
- Não incluir arquivos desnecessários no contexto de build (utilizar `.dockerignore`).
- Configurar health check nativo no Dockerfile ou Compose.

# Processo Passo a Passo
1. **Criação do `.dockerignore`**: Ignorar `node_modules`, `.git`, `.env`, logs e arquivos temporários.
2. **Construção do Estágio de Build**: Instalar dependências completas e compilar a aplicação.
3. **Construção do Estágio de Runtime**: Copiar apenas os artefatos compilados e dependências de produção para uma imagem base Alpine ou Distroless.
4. **Configuração de Usuário Não-Root**: Adicionar `USER appuser`.
5. **Definição de Portas e Comandos**: Expor portas (`EXPOSE`) e definir `CMD` em formato exec (`["node", "dist/app.js"]`).

# Checklist de Verificação
- [ ] O Dockerfile utiliza multi-stage build?
- [ ] O container roda com usuário sem privilégios administrativos?
- [ ] O arquivo `.dockerignore` impede o envio de segredos e arquivos pesados?
- [ ] O container inicializa e responde ao health check com sucesso?

# Critérios de Conclusão
Imagem Docker compacta, segura e validada para execução em produção.
