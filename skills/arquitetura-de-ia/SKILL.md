---
name: arquitetura-de-ia
description: Integração desacoplada de LLMs, arquitetura Provider-Agnostic, fallbacks e parametrização.
---

# Objetivo
Integrar recursos de inteligência artificial generativa de forma segura, performática, desacoplada e resiliente a falhas de fornecedores.

# Quando Usar
- Implementação de recursos que utilizam LLMs (análise de texto, extração de dados, geração de conteúdo).
- Configuração de estratégias de fallback entre provedores de IA (Gemini, Claude, OpenAI).

# Regras Específicas
- Nunca acoplar regras de negócio diretamente a SDKs de fornecedores de IA.
- Utilizar a interface canônica `ProvedorIA` com adapters intercambiáveis.
- Implementar fallback automático para provedor secundário em caso de erro 5xx ou timeout.
- Versionar prompts e tratar respostas com validação estrita de schema (ex: Zod/Pydantic).

# Processo Passo a Passo
1. **Definição da Interface do Provider**: Criar método `gerarResposta(prompt, opcoes): Promise<RespostaIA>`.
2. **Implementação de Adapters**: Desenvolver conectores concretos para Gemini, Claude e OpenAI.
3. **Configuração de Fallback**: Implementar orquestrador que tenta o modelo principal e comuta para o secundário em caso de falha.
4. **Validação Estruturada**: Forçar o modelo a retornar JSON e validar contra schema antes de repassar à aplicação.
5. **Registro de Telemetria**: Gravar métricas de tokens, latência e custo estimado.

# Checklist de Verificação
- [ ] As regras de negócio não conhecem a API concreta do modelo de IA?
- [ ] Existe fallback automático configurado para mitigar indisponibilidade?
- [ ] As respostas do modelo são validadas contra um schema rígido antes do uso?
- [ ] O consumo de tokens e custos está instrumentado?

# Critérios de Conclusão
Integração de IA robusta, desacoplada, resiliente e protegida contra falhas de provedores.
