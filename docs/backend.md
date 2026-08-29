# Diretrizes para Desenvolvimento Backend

> **Padrão**: Lucas Engineering Standard (LES)  
> **Versão**: 1.0.0

---

## 1. Padrões de Design de APIs RESTful

- **Substantivos no Plural**: Endpoints devem representar recursos (`/usuarios`, `/faturas`, `/relatorios`).
- **Verbos HTTP Canônicos**:
  - `GET`: Recuperação de recursos (idempotente, sem efeitos colaterais).
  - `POST`: Criação de recursos ou execução de comandos de negócio.
  - `PUT`: Substituição completa de um recurso.
  - `PATCH`: Atualização parcial de campos específicos.
  - `DELETE`: Remoção (ou soft delete) de recurso.
- **Status Codes HTTP Padronizados**:
  - `200 OK`: Sucesso com retorno de dados.
  - `201 Created`: Criação de recurso bem-sucedida (retornar cabeçalho `Location` ou objeto criado).
  - `204 No Content`: Sucesso sem corpo de retorno (comum em exclusões).
  - `400 Bad Request`: Falha de validação ou payload malformado.
  - `401 Unauthorized`: Falha de autenticação (não autenticado).
  - `403 Forbidden`: Falha de autorização (sem permissão).
  - `404 Not Found`: Recurso não encontrado.
  - `409 Conflict`: Violação de regra de negócio ou estado duplicado.
  - `422 Unprocessable Entity`: Erro semântico na requisição.
  - `429 Too Many Requests`: Limite de taxa excedido.
  - `500 Internal Server Error`: Erro inesperado não tratado.

---

## 2. Estrutura Canônica de Diretórios

```text
src/
├── configuracoes/          # Variáveis de ambiente e constantes tipadas
├── middlewares/            # Middlewares de rota (auth, rate-limit, erro, correlation)
├── modulos/
│   └── financeiro/
│       ├── controladores/  # Controllers HTTP
│       ├── servicos/       # Services com lógica de domínio
│       ├── repositorios/   # Repositories para banco de dados
│       ├── dtos/           # Schemas de validação e interfaces
│       └── entidades/      # Entidades do ORM/Database
├── utilitarios/            # Funções utilitárias puras
└── app.ts / main.py        # Ponto de inicialização da aplicação
```

---

## 3. Regras de Implementação

### 3.1 Nomes em Português para Negócio
Todo o código que expressa lógica de negócio DEVE ser escrito em português:
```typescript
// Correto:
export class ProcessarPagamentoServico {
  constructor(private readonly pagamentoRepositorio: PagamentoRepositorio) {}

  async executar(dados: CriarPagamentoDTO): Promise<PagamentoEntidade> {
    // Regra de negócio
  }
}
```

### 3.2 Validação de Entrada
Toda requisição deve ser validada na borda via bibliotecas de schema validation (ex: Zod, Joi, Pydantic) antes de atingir a camada de serviço.

### 3.3 Tratamento Centralizado de Exceções
- Erros de negócio devem lançar exceções customizadas de domínio (ex: `RecursoNaoEncontradoExcecao`, `RegraDeNegocioExcecao`).
- Um middleware global deve interceptar essas exceções e formatar o JSON no contrato canônico do LES.
