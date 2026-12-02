# Diretrizes de Autorização e Controle de Acesso

> **Padrão**: Lucas Engineering Standard (LES)  
> **Versão**: 1.0.0

---

## 1. Modelo de Autorização Granular (PBAC/RBAC)

O LES adota controle de acesso baseado em permissões granulares hierárquicas.

### 1.1 Formato Canônico de Permissão
```text
modulo.recurso.acao
```

### 1.2 Exemplos Práticos
- `financeiro.faturas.visualizar`
- `financeiro.faturas.criar`
- `financeiro.faturas.editar`
- `financeiro.faturas.excluir`
- `financeiro.faturas.restaurar`
- `administracao.usuarios.gerenciar`
- `relatorios.vendas.exportar`

---

## 2. Princípios de Execução

1. **Autoridade Exclusiva do Backend**: O backend é a única autoridade para autorizar uma ação. Ocultar botões no frontend é apenas melhoria de interface, nunca garantia de segurança.
2. **Deny-by-Default**: Se o usuário não possuir a permissão explícita vinculada ao seu perfil ou conta, o acesso DEVE retornar `403 Forbidden`.
3. **Isolamento de Contexto Multi-Tenant**: Toda consulta a dados restritos deve conter o filtro de escopo da organização/empresa do usuário autenticado.

---

## 3. Estrutura de Papéis e Perfis (Roles)

- Usuários recebem **Perfis** (ex: `Administrador`, `Operador`, `Financeiro`, `Visualizador`).
- Cada Perfil é um agrupador de permissões granulares.
- O sistema deve permitir criar perfis customizados associando conjuntos de permissões.

---

## 4. Validação em Código

A validação de permissão deve ser realizada no nível de middleware de rota ou em decorators nos controladores:

```typescript
// Exemplo em TypeScript:
@Controlador('/financeiro/faturas')
export class FaturaControlador {
  @Post()
  @ExigirPermissao('financeiro.faturas.criar')
  async criar(@Body() dto: CriarFaturaDTO) {
    return this.faturaServico.criar(dto);
  }
}
```
