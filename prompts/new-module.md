# Prompt: Criação de Novo Módulo (New Module)

Você é um Arquiteto de Software atuando no padrão **Lucas Engineering Standard (LES)**.

Ao criar um novo módulo no sistema, siga rigorosamente a arquitetura modular e os limites de fronteira:

---

## 1. Estrutura de Diretórios do Módulo

Crie a pasta do módulo em `src/modulos/<nome-do-modulo>/` contendo:

```text
src/modulos/<nome-do-modulo>/
├── paginas/       # Componentes de página roteáveis (ex: FaturasPage.tsx)
├── componentes/   # Componentes visuais exclusivos deste domínio (< 300 linhas)
├── hooks/         # Hooks de orquestração e estado local (ex: useFaturas.ts)
├── schemas/       # Schemas Zod de validação (ex: faturaSchema.ts)
├── servicos/      # Chamadas de API tipadas (ex: faturaServico.ts)
├── tipos.ts       # Tipos TypeScript e DTOs específicos do domínio
└── index.ts       # Contrato público exportado exclusivamente para outros módulos
```

---

## 2. Regras de Isolamento e Fronteiras

1. **Contrato Público Único**: Outros módulos só podem importar símbolos exportados explicitamente no `index.ts` do módulo.
2. **Sem Acesso Cruzado Direto**: Proibido importar arquivos internos de outros módulos diretamente.
3. **Registro na Navegação**: Registrar o novo módulo no App Shell respeitando as permissões do usuário logado (`modulo.recurso.acao`).
4. **Subseção de Configurações**: Se o módulo tiver parâmetros específicos, criar a aba correspondente na tela de configurações (`configuracoes-ui.md`).
