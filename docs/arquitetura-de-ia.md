# Diretrizes de Arquitetura de IA como Provider

> **Padrão**: Lucas Engineering Standard (LES)  
> **Versão**: 1.1.0

---

## 1. Princípio da Arquitetura Agnostic Provider

**NUNCA acople regras de negócio diretamente a uma API de IA específica (Google Gemini, OpenAI, Anthropic Claude).**

Toda comunicação com LLMs deve passar por uma interface de provider desacoplada:

```text
┌──────────────────────────────────────┐
│     Serviço de Negócio               │ (ex: AnalisarCurriculoServico)
└──────────────────┬───────────────────┘
                   │
                   ▼
┌──────────────────────────────────────┐
│     Interface ProvedorIA             │ (Contrato canônico do LES)
└──────────────────┬───────────────────┘
         ┌─────────┼─────────┐
         ▼         ▼         ▼
    ┌────────┐┌────────┐┌────────┐
    │ Gemini ││ Claude ││ OpenAI │ (Adapters concretos com fallback automático)
    └────────┘└────────┘└────────┘
```

---

## 2. Configuração Dinâmica e Parâmetros de Execução

Os parâmetros de modelos de IA devem ser configuráveis via módulo administrativo:

```json
{
  "provedorPrincipal": "GEMINI_1_5_PRO",
  "provedorFallback": "CLAUDE_3_5_SONNET",
  "temperatura": 0.2,
  "maxTokens": 4096,
  "timeoutMs": 15000,
  "custoMaximoPorChamadaUsd": 0.05,
  "habilitado": true
}
```

---

## 3. Resiliência e Fallback Automático

1. **Timeout e Retry**: Definir timeout estrito (ex: 15s). Falhas transitórias sofrem até 2 retries.
2. **Fallback Transparente**: Se o provedor principal retornar erro 5xx ou timeout, o sistema comuta automaticamente para o provedor secundário registrado.
3. **Controle de Custos e FinOps de IA**:
   - Registrar para cada chamada: `provedor`, `modelo`, `tokensPrompt`, `tokensResposta`, `tempoRespostaMs` e `custoEstimado`.
4. **Versionamento de Prompts**: Prompts devem ser versionados em código e testados com avaliações automatizadas (evals).
