---
name: arquitetura-modular
description: Estruturação de Monólitos Modulares, definição de fronteiras, contratos públicos e desacoplamento.
---

# Objetivo
Desenhar e manter módulos independentes dentro de um Monólito Modular, garantindo que as fronteiras de domínio sejam estritamente respeitadas e que a comunicação ocorra apenas via contratos públicos.

# Quando Usar
- Ao criar um novo módulo no sistema (ex: `modulos/faturamento`).
- Ao auditar acoplamento entre módulos existentes.
- Ao planejar a futura extração de um módulo para microsserviço independente.

# Regras Específicas
- Módulos **nunca** importam repositórios, entidades internas ou serviços privados de outros módulos.
- A comunicação síncrona deve ocorrer exclusivamente via interfaces e DTOs exportados pelo contrato público (`index.ts` / `__init__.py`).
- A comunicação assíncrona deve utilizar eventos de integração.
- Proibido executar queries SQL com `JOIN` direto entre tabelas de módulos distintos.

# Processo Passo a Passo
1. **Delimitação de Escopo**: Definir as responsabilidades únicas do novo módulo.
2. **Criação da Estrutura Interna**: Criar pastas `controlador/`, `aplicacao/`, `dominio/`, `repositorio/`, `dto/` e `eventos/` conforme a necessidade real.
3. **Definição do Contrato Público**: Declarar a interface pública do módulo com os métodos e DTOs acessíveis externamente.
4. **Verificação de Acoplamento**: Garantir que nenhum import privado vaze para fora do módulo.

# Checklist de Verificação
- [ ] O módulo possui ponto de entrada público (`index.ts`) exportando apenas o que é público?
- [ ] Nenhum outro módulo acessa diretamente as tabelas ou repositórios deste módulo?
- [ ] Os DTOs de entrada e saída utilizam nomes em português?

# Critérios de Conclusão
Módulo logicamente isolado, comunicando-se apenas por contratos públicos ou eventos.
