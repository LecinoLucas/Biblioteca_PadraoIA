# Guia de Contribuição — Lucas Engineering Standard (LES)

Agradecemos o interesse em contribuir com o **Lucas Engineering Standard (LES)**! Este repositório estabelece um padrão de engenharia pragmático, seguro e otimizado para colaboração entre desenvolvedores humanos e agentes autônomos de IA.

---

## 1. Princípios de Contribuição

Ao propor alterações, adições ou correções:

1. **Simplicidade e Pragmatismo**: Evite overengineering ou padrões puramente cosméticos. Todo padrão deve resolver um problema real de manutenção, segurança ou escalabilidade.
2. **Compatibilidade com IA**: As diretrizes devem ser inequívocas, estruturadas e fáceis de serem interpretadas e executadas por modelos de linguagem (Claude Code, Codex, Antigravity).
3. **Generalidade Pública**: Nunca inclua regras específicas de empresas privadas, credenciais, segredos ou dados pessoais.
4. **Alinhamento com AGENTS.md**: Nenhuma documentação, skill ou template pode entrar em conflito com as diretrizes de `AGENTS.md`.

---

## 2. Como Contribuir

### 2.1 Reportando Problemas ou Sugestões
- Abra uma **Issue** descrevendo com clareza o problema, contexto e proposta de melhoria.
- Para novas skills ou mudanças conceituais amplas, descreva a motivação e um exemplo de caso de uso.

### 2.2 Submetendo Alterações (Pull Requests)
1. Faça um Fork do repositório.
2. Crie uma branch para sua modificação:
   ```bash
   git checkout -b feat/nova-diretriz-observabilidade
   ```
3. Garanta que todas as alterações sigam os padrões de nomenclatura e estrutura do LES.
4. Utilize mensagens de commit no padrão [Conventional Commits](https://www.conventionalcommits.org/pt-br/v1.0.0/):
   - `feat: adiciona skill de profiling de memoria`
   - `fix: corrige contrato de erro no template backend`
   - `docs: atualiza guia de autenticacao com rotas mfa`
5. Abra o Pull Request descrevendo o impacto das alterações.

---

## 3. Estrutura de uma Skill (`skills/<nome>/SKILL.md`)

Ao criar uma nova skill, ela **obrigatoriamente** deve conter as seções:
- `---` Frontmatter YAML com `name` e `description`
- `# Objetivo`
- `# Quando Usar`
- `# Regras Específicas`
- `# Processo Passo a Passo`
- `# Checklist de Verificação`
- `# Critérios de Conclusão`

---

## 4. Versionamento

Este projeto adere rigorosamente ao [SemVer](https://semver.org/lang/pt-BR/):
- **MAJOR (vX.0.0)**: Quebras de contrato, mudanças arquiteturais incompatíveis em `AGENTS.md`.
- **MINOR (v1.X.0)**: Novas skills, novos documentos, novos templates sem quebra de compatibilidade.
- **PATCH (v1.0.X)**: Correções textuais, ajustes de links, melhorias de clareza.
