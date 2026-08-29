---
name: adr
description: Criação e manutenção de Architecture Decision Records (ADRs) para rastreabilidade técnica.
---

# Objetivo
Registrar decisões arquiteturais relevantes de forma estruturada, mantendo o histórico de escolhas técnicas, alternativas avaliadas e consequências.

# Quando Usar
- Ao adotar um novo padrão arquitetural, biblioteca central, banco de dados ou protocolo de comunicação.
- Ao realizar refatorações de grande porte que alterem o fluxo de dados ou limites entre módulos.

# Regras Específicas
- ADRs devem ser criados na pasta `docs/decisoes/` seguindo a nomenclatura `ADR-XXX-titulo-curto.md`.
- Conter obrigatoriamente: Contexto, Alternativas Avaliadas, Decisão e Consequências (Positivas e Negativas).
- Uma vez aceito, um ADR não deve ser modificado; para reverter uma decisão, crie um novo ADR que substitui o anterior.

# Processo Passo a Passo
1. **Identificação da Decisão**: Reconhecer que uma escolha técnica possui impacto relevante a longo prazo.
2. **Cópia do Template**: Utilizar o modelo padrão `docs/decisoes/TEMPLATE.md`.
3. **Preenchimento dos Campos**: Documentar o problema real, alternativas consideradas com trade-offs e a justificativa da decisão.
4. **Revisão e Registro**: Submeter o ADR junto ao PR de implementação ou planejamento.

# Checklist de Verificação
- [ ] O ADR seguiu o formato padrão com todas as seções obrigatórias?
- [ ] Foram listadas alternativas reais com seus respectivos prós e contras?
- [ ] As consequências negativas (trade-offs) foram documentadas honestamente?

# Critérios de Conclusão
Decisão arquitetural formalmente registrada, versionada e compreensível para futuros mantenedores e agentes de IA.
