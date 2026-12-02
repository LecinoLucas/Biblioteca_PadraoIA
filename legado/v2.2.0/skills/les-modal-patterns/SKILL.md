---
name: les-modal-patterns
description: Padrão empresarial para modais, drawers e cadastro contextual in-place do LES. Define dimensionamento de modais, focus trap, acessibilidade e retenção de estado de formulários.
---

# Diretrizes de Modais e Cadastro Contextual no LES

> **Padrão**: Lucas Engineering Standard (LES) — Frontend Foundation 2.1  
> **Template de Referência**: `templates/frontend/seletor-contextual.tsx`

---

## 1. Classificação e Dimensionamento de Modais

| Tipo de Superfície | Dimensão Tailwind | Casos de Uso Recomendados |
| :--- | :--- | :--- |
| **Modal Pequeno (sm)** | `max-w-sm` (~380px) | Alertas de confirmação crítica, exclusões e diálogos sim/não. |
| **Modal Médio (md)** | `max-w-md` (~480px) | Cadastros rápidos *in-place*, edições curtas (< 6 campos). |
| **Modal Grande (lg)** | `max-w-lg` ou `max-w-2xl` | Formulários em duas colunas, configurações pontuais. |
| **Fullscreen** | `max-w-6xl` ou tela cheia | Visualização de documentos, PDFs e relatórios complexos. |
| **Drawer Lateral** | `w-[450px]` a `w-[650px]` | Visualização de detalhes completos, históricos e filtros. |

---

## 2. Fluxo Canônico de Cadastro Contextual In-Place

Em formulários com campos de seleção de entidade (`Cliente`, `Fornecedor`, `Produto`, `Categoria`):

```text
1. Usuário está preenchendo um formulário principal (ex: Venda).
2. Campo de seleção possui a opção: [+ Cadastrar novo cliente].
3. Usuário clica: abre Modal Médio (md) in-place.
4. Usuário preenche os dados do novo cliente e clica em Salvar.
5. Modal fecha, o novo cliente é SELECIONADO AUTOMATICAMENTE no seletor.
6. NENHUM DADO previamente digitado na Venda é perdido.
```

---

## 3. Tratamento de Permissões no Cadastro Contextual

- Se o usuário **possui permissão** (`clientes.criar`): Exibir botão `[+ Cadastrar novo cliente]` ativo.
- Se o usuário **NÃO possui permissão**:
  - Omitir o botão de cadastro; OU
  - Exibir desabilitado com tooltip informativo: *"Você não possui permissão para cadastrar novos clientes. Contate o administrador."*
