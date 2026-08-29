# Diretrizes para Desenvolvimento Backend Modular

> **Padrão**: Lucas Engineering Standard (LES)  
> **Versão**: 1.1.0

---

## 1. Arquitetura Modular e Camadas de Responsabilidade

O backend adota o **Monólito Modular** com separação clara entre código compartilhado, infraestrutura e módulos de negócio.

```text
src/
├── configuracao/          # Leitura centralizada de variáveis tipadas
├── infraestrutura/        # Conexões de banco, clients HTTP, cache, mensageria
├── compartilhado/         # Middlewares globais, utilitários puros, tipos canônicos
└── modulos/
    ├── faturamento/       # Módulo coeso com responsabilidade única
    │   ├── controlador/   # Recebe requisições HTTP, valida DTOs
    │   ├── aplicacao/     # Casos de uso (Serviços) e orquestração
    │   ├── dominio/       # Regras puras, entidades e eventos de domínio
    │   ├── repositorio/   # Persistência isolada do banco
    │   ├── dto/           # Schemas Zod/Pydantic de entrada e saída
    │   ├── eventos/       # Handlers de eventos e emissores
    │   └── index.ts       # Contrato público exportado para outros módulos
    └── usuarios/
```

---

## 2. Contratos Públicos entre Módulos

Cada módulo deve possuir um ponto de entrada público (`index.ts` / `__init__.py`) que exporta exclusivamente:
- DTOs públicos de entrada e saída.
- Interfaces de serviços públicos que outros módulos podem consumir.
- Tipos de eventos de integração emitidos pelo módulo.

Nenhum arquivo interno (repositórios, modelos de banco, helpers privados) deve ser exportado ou importado diretamente por outros módulos.

---

## 3. Padrão RESTful e Códigos de Status

- Endpoints utilizam substantivos no plural (`/faturas`, `/usuarios`).
- Verbos HTTP: `GET` (busca), `POST` (criação/comando), `PUT` (substituição), `PATCH` (atualização parcial), `DELETE` (remoção lógica/física).
- Respostas de erro aderem 100% ao contrato canônico com `sucesso: false`, `codigo`, `mensagem`, `detalhes` e `correlationId`.
- Regras de negócio, métodos, variáveis e classes escritas em português idiomático.
