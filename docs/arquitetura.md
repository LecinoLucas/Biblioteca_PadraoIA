# Diretrizes de Arquitetura de Software

> **Padrão**: Lucas Engineering Standard (LES)  
> **Versão**: 1.0.0  
> **Status**: Normativo

---

## 1. Visão Geral

A arquitetura definida pelo **Lucas Engineering Standard (LES)** prioriza **clareza, simplicidade, desacoplamento e manutenibilidade**. O objetivo primordial é permitir que desenvolvedores e agentes de IA compreendam e evoluam o sistema sem fricção e sem overengineering.

---

## 2. Separação entre Backend e Frontend

- **Desacoplamento Completo**: Backend e Frontend devem residir em estruturas independentes e comunicar-se estritamente através de contratos de API (REST/JSON ou gRPC/Websockets quando justificado).
- **Sem Dependência de Sessão em Memória**: O backend deve ser stateless, permitindo escalabilidade horizontal imediata.
- **Contratos Fortemente Tipados**: Toda comunicação deve ser balizada por schemas e DTOs tipados em ambas as pontas.

---

## 3. Arquitetura em Camadas do Backend

O backend adota uma arquitetura em camadas pragmática e unidirecional:

```text
[ Requisição HTTP / Evento ]
             │
             ▼
      [ Middleware ]  (Auth, CorrelationId, RateLimit, Logging)
             │
             ▼
     [ Controller / Handler ]  (Validação de DTO, HTTP Status)
             │
             ▼
     [ Service / Caso de Uso ]  (Regras de Domínio, Transações)
             │
             ▼
    [ Repository / Persistência ]  (Acesso a Banco, Queries, ORM)
             │
             ▼
     [ Banco de Dados / Cache ]
```

### 3.1 Responsabilidades por Camada

1. **Controllers / Handlers**:
   - Ponto de entrada HTTP.
   - Valida a entrada contra schemas/DTOs.
   - Chama o Service correspondente passando dados tipados.
   - Retorna a resposta HTTP mapeada com status code adequado.
   - **Regra**: Proibido conter regras de negócio, cálculos ou chamadas diretas a bancos de dados.

2. **Services / Casos de Uso**:
   - Concentra as regras de negócio puras.
   - Orquestra chamadas a múltiplos Repositories, integrações externas ou serviços de notificação.
   - Gerencia transações quando múltiplas operações de banco devem ser atômicas.
   - Dispara eventos de domínio e logs de auditoria.

3. **Repositories**:
   - Isolamento de acesso aos dados.
   - Implementa consultas, filtros, paginação e comandos de persistência.
   - Encapsula chamadas ao ORM, query builder ou drivers de banco de dados.

4. **DTOs / Schemas & Validators**:
   - Define a estrutura de dados de entrada e saída.
   - Executa validações estruturais e sanitização na borda da aplicação.

5. **Models / Entities**:
   - Mapeamento das tabelas ou estruturas persistidas do domínio.

---

## 4. Limites de Complexidade e Tamanho de Código

- **Responsabilidade Única (SRP)**: Cada arquivo deve executar apenas uma função coesa.
- **Tamanho Recomendado**: Menos de **300 linhas** por arquivo.
- **Limite Máximo**: **500 linhas**. Arquivos acima deste limite devem ser divididos antes da adição de novas features.
- **Complexidade Ciclomática**: Módulos e funções devem evitar encadeamentos profundos de `if/else` (máximo 3 níveis de aninhamento).

---

## 5. Registro de Decisões de Arquitetura (ADR)

Toda decisão arquitetural de grande impacto (ex: adoção de novo banco de dados, mudança de protocolo de mensageria, migração de framework) deve ser documentada através de um **Architecture Decision Record (ADR)** contendo:
- Título e Data
- Status (Proposto, Aceito, Deprecado)
- Contexto do problema
- Decisão tomada
- Consequências positivas e negativas
