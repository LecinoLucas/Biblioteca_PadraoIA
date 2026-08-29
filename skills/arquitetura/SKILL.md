---
name: arquitetura
description: Definição estrutural, desenho de módulos, camadas e contratos de comunicação.
---

# Objetivo
Garantir que novos módulos e subsistemas sigam a separação de camadas do LES (Controllers, Services, Repositories, Entities, DTOs, Middlewares) sem acoplamentos indevidos.

# Quando Usar
- Na criação de novos módulos ou microsserviços.
- Durante refatorações que envolvam redistribuição de responsabilidades.

# Regras Específicas
- Controllers nunca acessam o banco de dados diretamente.
- Services contêm a lógica de domínio pura e gerenciam transações.
- Repositories encapsulam 100% das queries e do acesso à camada de persistência.
- O backend deve permanecer stateless.

# Processo Passo a Passo
1. **Identificação do Domínio**: Definir as entidades e agregados do módulo.
2. **Desenho de Interfaces**: Especificar as assinaturas de Services e Repositories.
3. **Definição de DTOs e Schemas**: Criar contratos de entrada e saída tipados.
4. **Isolamento de Camadas**: Garantir que dependências fluam para dentro (Controllers -> Services -> Repositories).
5. **Documentação**: Atualizar ou criar ADR caso introduza novo padrão.

# Checklist de Verificação
- [ ] As regras de negócio estão estritamente dentro da camada de Service?
- [ ] Controllers apenas validam DTOs e delegam para Services?
- [ ] O acesso a dados está isolado em Repositories?
- [ ] As entidades possuem nomes em português claro?

# Critérios de Conclusão
Arquitetura validada, desacoplada e sem violações de fronteiras entre camadas.
