# Estrutura de Diretórios Recomendada para Backend

```text
src/
├── configuracoes/           # Leitura centralizada de variáveis de ambiente
│   └── ambiente.ts
├── middlewares/             # Middlewares de rota
│   ├── autenticacao.middleware.ts
│   ├── autorizacao.middleware.ts
│   ├── erro-global.middleware.ts
│   └── correlation-id.middleware.ts
├── modulos/
│   └── faturamento/         # Módulo de negócio coeso
│       ├── controladores/
│       │   └── fatura.controlador.ts
│       ├── servicos/
│       │   └── processar-fatura.servico.ts
│       ├── repositorios/
│       │   ├── fatura.repositorio.interface.ts
│       │   └── fatura.repositorio.pg.ts
│       ├── dtos/
│       │   ├── criar-fatura.dto.ts
│       │   └── resposta-fatura.dto.ts
│       └── entidades/
│           └── fatura.entidade.ts
├── utilitarios/
│   ├── data-hora.util.ts
│   └── formatador.util.ts
└── app.ts
```
