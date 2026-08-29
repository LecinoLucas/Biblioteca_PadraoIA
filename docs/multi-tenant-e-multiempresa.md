# Diretrizes de Arquitetura Multi-Tenant, Multiempresa e Multifilial

> **Padrão**: Lucas Engineering Standard (LES)  
> **Versão**: 1.1.0

---

## 1. Estratégias de Multi-Tenant para SaaS

O LES suporta três estratégias de isolamento de dados para aplicações SaaS:

| Estratégia | Descrição | Vantagens | Desvantagens | Quando Usar |
| :--- | :--- | :--- | :--- | :--- |
| **1. Shared DB / Shared Schema** | Todas as empresas compartilham tabelas com coluna `tenant_id`. | Menor custo, fácil manutenção e migrations rápidas. | Risco de vazamento se esquecer o filtro `tenant_id`. | **Padrão para 90% dos SaaS (H1/H2).** |
| **2. Shared DB / Separate Schema** | Um banco único com um schema PostgreSQL por cliente (`tenant_a.usuarios`). | Maior isolamento lógico, dados separados. | Migrations mais lentas (rodar em cada schema). | Clientes com requisitos de conformidade intermediários. |
| **3. Database por Tenant** | Cada cliente possui seu próprio banco de dados físico/lógico. | Máximo isolamento de segurança e performance. | Alto custo operacional e infraestrutura complexa. | Clientes Enterprise e regulamentações extremas (H3). |

---

## 2. Padrão Multiempresa e Multifilial

Para sistemas de gestão empresarial (ERPs), o LES estabelece a seguinte hierarquia conceitual:

```text
Usuário
   │
   ▼
Empresa (Tenant Principal / CNPJ Matriz)
   │
   ▼
Filial (Unidade Operacional / Filial)
   │
   ▼
Módulo (ex: Financeiro, Estoque)
   │
   ▼
Recurso (ex: Faturas, Produtos)
   │
   ▼
Ação (ex: Criar, Visualizar, Aprovar)
```

### 2.1 Validação de Contexto no Backend
O middleware de autorização deve validar não apenas se o usuário tem a permissão, mas se tem a permissão **dentro da empresa e filial ativa**:

```typescript
// Validação contextual:
exigirPermissao({
  permissao: 'financeiro.faturas.aprovar',
  empresaId: contexto.empresaId,
  filialId: contexto.filialId
});
```
