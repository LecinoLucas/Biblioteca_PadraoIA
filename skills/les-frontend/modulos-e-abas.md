# Diretrizes de Organização de Módulos e Abas

> **Padrão**: Lucas Engineering Standard (LES) — Frontend & UX 2.0

---

## 1. Arquitetura de Navegação de Referência

Cada módulo empresarial organiza suas funcionalidades em uma hierarquia visual coesa:

```text
Módulo
 ├── Visão geral
 ├── Cadastros
 ├── Operações
 ├── Relatórios
 └── Configurações
      ├── Geral
      ├── Permissões
      ├── Integrações
      └── Preferências
```

> **Atenção**: Esta estrutura é uma **referência recomendada e não uma obrigação rígida**. A IA e o engenheiro devem analisar o domínio real da aplicação antes de criar abas e seções.

---

## 2. Princípios de Hierarquia e Profundidade

1. **Evitar Excesso de Níveis**: Não sobrecarregue a interface com múltiplos subníveis complexos.
2. **Profundidade Máxima Recomendada**:
   ```text
   Módulo (Sidebar) ➔ Aba (Topo) ➔ Subaba (Pills/Tabs Secundárias)
   ```
   Utilizar o terceiro nível apenas quando estritamente necessário. Se uma tela exigir mais que 3 níveis, reavalie a arquitetura do domínio ou utilize Drawers laterais para detalhes.
3. **Persistência de Estado na URL**: Toda navegação de abas deve sincronizar seu estado com query params (ex: `/financeiro?aba=operacoes&subaba=divergencias`), permitindo compartilhamento de links diretos e retenção de contexto no refresh.
4. **Primeira Aba Padrão**: A tela de maior frequência operacional deve ser sempre a aba padrão selecionada ao acessar o módulo.

