# Lucas Engineering Standard — Instruções para Claude Code

Este repositório define o **Lucas Engineering Standard (LES)**, o padrão corporativo de arquitetura, código, governança e engenharia de software para sistemas e agentes de IA.

---

## Contrato Mestre Obrigatório

> **ATENÇÃO CLAUDE CODE**: Antes de propor ou implementar qualquer solução, você DEVE ler e seguir rigorosamente as diretrizes estabelecidas em [`AGENTS.md`](./AGENTS.md).

---

## Comandos Rápidos e Referências

- **Normas Gerais e Regras de Código**: Consulte [`AGENTS.md`](./AGENTS.md)
- **Guias de Engenharia Detalhados**: Consulte o diretório [`docs/`](./docs/)
- **Skills Operacionais**: Consulte [`skills/`](./skills/) para fluxos passo a passo
- **Prompts Especializados**: Consulte [`prompts/`](./prompts/) para execução guiada
- **Templates de Código e Infra**: Consulte [`templates/`](./templates/)

---

## Princípios de Execução para Claude Code

1. **Linguagem**: Regras de negócio, nomes de métodos, classes, variáveis e documentação devem ser em **Português**. Nomes técnicos, bibliotecas e termos de APIs permanecem nos nomes originais.
2. **Arquitetura em Camadas**: Separar rigidamente Controllers (enxutos), Services (regras de negócio) e Repositories (acesso a dados).
3. **Responsabilidade Única**: Manter arquivos concisos (idealmente < 300 linhas, máximo absoluto 500 linhas).
4. **Segurança e Defesa em Profundidade**: Deny-by-default, menor privilégio, validação estrita em todas as bordas e consultas parametrizadas.
5. **Erros Padronizados**: Sempre utilizar a estrutura unificada com `sucesso`, `codigo`, `mensagem`, `detalhes` e `correlationId`.
6. **Planejamento Obrigatório**: Analisar requisitos, verificar impactos e planejar antes de executar alterações em projetos.
