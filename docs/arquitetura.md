# Diretrizes de Arquitetura de Software — Modular e Escalável

> **Padrão**: Lucas Engineering Standard (LES)  
> **Versão**: 1.1.0  
> **Status**: Normativo  
> **Princípio Central**: *Design for evolution, not for imaginary scale* (Projetar para evolução, não para escala imaginária).

---

## 1. Princípio Fundamental de Evolução

A arquitetura do LES estabelece que a complexidade de um sistema deve ser estritamente proporcional ao seu estágio de maturidade e necessidades reais. Não adotamos padrões apenas por aparência ou especulação de tráfego.

```text
[ H1 — Agora ] ───────► [ H2 — Crescimento ] ───────► [ H3 — Escala ]
Modular Monolith        Módulos Desacoplados          Serviços Independentes
Simplicidade & Coesão   Workers Assíncronos & Cache   Escala & Deploy Isolado
```

### 1.1 Os Três Horizontes de Arquitetura
- **H1 (Agora)**: O que o sistema precisa para operar com qualidade, estabilidade e clareza hoje. Foco no monólito modular, banco relacional único e regras bem delimitadas.
- **H2 (Crescimento)**: O que precisará evoluir quando o volume aumentar (cache com Redis, filas assíncronas, réplicas de leitura). As fronteiras do H1 já preparam o sistema para o H2 sem reescrita.
- **H3 (Escala Massiva)**: O que será necessário em escala extrema (extração de microsserviços específicos, particionamento de banco). Implementar H3 prematuramente é proibido.

---

## 2. Modular Monolith como Arquitetura Padrão

**O Monólito Modular é a arquitetura padrão para a grande maioria dos novos sistemas construídos sob o LES.**

Microsserviços **não** devem ser adotados no dia zero. O monólito modular combina a simplicidade operacional de um único deploy com o rigoroso isolamento lógico de código por módulos de negócio.

```text
backend/
├── modulos/
│   ├── usuarios/
│   ├── autenticacao/
│   ├── financeiro/
│   ├── notificacoes/
│   └── relatorios/
│
├── compartilhado/    # Utilitários puros, formatadores, tipos globais
├── infraestrutura/   # Database pools, adapters HTTP, mensageria
└── configuracao/     # Variáveis de ambiente tipadas e settings
```

### 2.1 Estrutura Interna de um Módulo
Cada módulo deve conter apenas as camadas que realmente utiliza:

```text
modulos/financeiro/
├── controlador/      # Rotas HTTP e validação de entrada
├── aplicacao/        # Casos de uso, orquestração e transações
├── dominio/          # Entidades puras, regras de negócio e eventos
├── repositorio/      # Acesso ao banco de dados isolado
├── dto/              # Contratos de entrada/saída tipados
├── eventos/          # Produtores e consumidores de eventos
└── testes/           # Testes unitários e de integração do módulo
```

---

## 3. Fronteiras e Regras de Comunicação entre Módulos

Para garantir que o monólito modular possa evoluir sem se tornar uma "bola de lama" (big ball of mud), as seguintes regras de fronteira são inegociáveis:

### 3.1 O que é PROIBIDO ❌
- Um módulo **NUNCA** deve acessar diretamente o repositório ou banco interno de outro módulo.
- Um módulo **NUNCA** deve importar entidades ou models internos de outro módulo.
- Um módulo **NUNCA** deve executar queries SQL com `JOIN` direto em tabelas de outro módulo.

### 3.2 O que é PERMITIDO ✅
- Comunicação via **Contratos Públicos** (interfaces exportadas e DTOs públicos).
- Comunicação via **Eventos de Integração** assíncronos.
- Chamada direta a **Serviços Públicos** expostos pela fachada do módulo.

```text
PERMITIDO:
┌──────────────┐         ┌────────────────────────┐         ┌──────────┐
│  Financeiro  │ ──────► │ Contrato/Serviço Públ. │ ──────► │    RH    │
└──────────────┘         └────────────────────────┘         └──────────┘

PROIBIDO:
┌──────────────┐         ┌────────────────────────┐         ┌──────────┐
│  Financeiro  │ ──────► │  RepositorioInternoRH  │ ──────► │ Banco RH │ ❌
└──────────────┘         └────────────────────────┘         └──────────┘
```

---

## 4. Caminho de Extração: Modular Monolith → Microservices

A extração de um módulo para um microsserviço independente só deve ocorrer mediante justificativa técnica ou operacional real:
1. **Necessidade de escala independente**: O módulo consome 90% da CPU/memória do sistema (ex: processamento de IA ou geração pesada de relatórios).
2. **Isolamento de falhas críticas**: Falhas no módulo não podem comprometer o resto da plataforma.
3. **Equipes autônomas e independentes**: Mais de 15 engenheiros trabalhando em domínios concorrentes.
4. **Ciclo de deploy divergente**: Módulos que precisam ser atualizados múltiplas vezes ao dia sem recompilar a aplicação principal.

### Ciclo de Extração Gradual:
```text
Modular Monolith ──► Módulo Isolado ──► Contrato Público ──► Evento/API ──► Serviço Independente
```

---

## 5. Regra Anti-Overengineering

A arquitetura deve ser sempre proporcional ao problema.

Antes de introduzir qualquer uma das tecnologias abaixo, o desenvolvedor ou agente de IA **DEVE justificar explicitamente**:
- **Microserviços, Kafka, Kubernetes, Elasticsearch, Redis avançado, Circuit Breakers pesados**:
  1. Qual problema de negócio real é resolvido?
  2. Qual custo financeiro e de infraestrutura é adicionado?
  3. Qual complexidade de manutenção e diagnóstico é introduzida?
  4. Por que a abordagem simples (ex: PostgreSQL com índices, monólito modular, filas simples) não é suficiente?
