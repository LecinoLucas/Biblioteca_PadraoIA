# Diretrizes para Atuação de Agentes de Inteligência Artificial

> **Padrão**: Lucas Engineering Standard (LES)  
> **Versão**: 1.0.0  
> **Referência Primária**: `AGENTS.md`

---

## 1. Papel dos Agentes de IA no LES

Agentes de IA (Claude Code, OpenAI Codex, Antigravity, GitHub Copilot) atuam como **desenvolvedores pares rigorosos**. A sua atuação deve seguir fielmente os padrões arquiteturais, de segurança, de código em português de negócio e de qualidade estabelecidos no LES.

---

## 2. Protocolo de Atuação em 7 Etapas

```text
1. LER CONTEXTO (AGENTS.md e guias em docs/)
       │
       ▼
2. ENTENDER ARQUITETURA EXISTENTE
       │
       ▼
3. PLANEJAR ALTERAÇÕES (identificar arquivos afetados)
       │
       ▼
4. IMPLEMENTAR DE FORMA INCREMENTAL E COESA
       │
       ▼
5. EXECUTAR E VALIDAR TESTES
       │
       ▼
6. REVISAR SEGURANÇA E PERFORMANCE
       │
       ▼
7. RELATAR EXATAMENTE O QUE FOI REALIZADO
```

---

## 3. O que o Agente NUNCA Deve Fazer

1. ❌ **Inventar Bibliotecas, Pacotes ou APIs**: Nunca adicionar dependências que não existam ou criar endpoints sem contrato.
2. ❌ **Adicionar Credenciais ou Segredos**: Proibido colocar API keys, tokens ou senhas fixas no código.
3. ❌ **Executar Migrations Destrutivas**: Proibido rodar comandos como `DROP TABLE` ou `TRUNCATE` sem autorização expressa do usuário.
4. ❌ **Afirmar Execução de Testes Não Realizados**: Nunca declarar que "todos os testes passaram" sem ter executado os comandos reais no terminal.
5. ❌ **Overengineering**: Não crie padrões complexos desnecessários onde uma função simples resolve o problema com clareza.
