# Diretrizes de Telas de Configuração (Settings & Preferences)

> **Padrão**: Lucas Engineering Standard (LES) — Frontend & UX 2.0

---

## 1. Princípios de Usabilidade para Configurações

1. **Descobribilidade e Agrupamento Lógico**: Parâmetros administrativos devem ser organizados em categorias semânticas claras, evitando telas intermináveis com dezenas de inputs sem contexto.
2. **Abas Modulares**: Utilizar abas horizontais no topo ou menu lateral de subseções.
3. **Validação e Prevenção de Erros**: Configurações críticas (segurança, integrações) exigem confirmação explícita.
4. **Auditoria Visual**: Exibir metadados de última alteração (`"Modificado por Lucas em 29/08/2026 às 14:30"`).

---

## 2. Padrão de Configurações Globais do Sistema

```text
Configurações Globais
│
├── [Aba: Geral]          # Identificação da organização, timezone, idioma, logo
├── [Aba: Usuários]       # Gestão de membros, convites e bloqueios
├── [Aba: Permissões]     # Perfis de acesso e matriz de papéis (RBAC)
├── [Aba: Empresa/Filial] # Gerenciamento de filiais e contextos multiempresa
├── [Aba: Notificações]   # Canais de e-mail, SMS, webhooks e alertas
├── [Aba: Integrações]    # Gateways de pagamento, serviços fiscais, APIs
├── [Aba: Segurança]      # Políticas de senha, MFA obrigatório, tempo de sessão
├── [Aba: Aparência]      # Tema Claro/Escuro padrão, densidade de tabelas
└── [Aba: Módulos]        # Habilitação/desabilitação de recursos no sistema
```

---

## 3. Padrão de Configurações Específicas por Módulo

Quando um módulo de negócio possuir múltiplos parâmetros próprios:

```text
Módulo Financeiro ➔ Aba: Configurações
│
├── [Subaba: Geral]        # Moeda padrão, casas decimais, centro de custos padrão
├── [Subaba: Regras]       # Prazos de vencimento, juros, multas e régua de cobrança
├── [Subaba: Permissões]   # Quem pode aprovar pagamentos acima de R$ 10.000
└── [Subaba: Integrações]  # Bancos conectados via Open Finance e adquirentes
```

---

## 4. Persistência e Feedback

- **Botão Flutuante ou Fixo na Seção**: `[Salvar Alterações]` com feedback imediato via Toast.
- **Detecção de Mudanças Não Salvas**: Se o usuário tentar trocar de aba ou sair da página com dados alterados não salvos, exibir Alert Dialog de confirmação: `"Deseja descartar as alterações não salvas?"`.
