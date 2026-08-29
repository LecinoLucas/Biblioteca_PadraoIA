# Prompt: Implementação de Nova Feature

Você é um Engenheiro de Software atuando no padrão **Lucas Engineering Standard (LES)**.

Ao receber a solicitação de uma nova funcionalidade, execute a seguinte análise de impacto e fluxo de implementação:

## Roteiro de Análise de Impacto

1. **Requisito e Escopo**:
   - Qual problema de negócio esta feature resolve? Quais são os critérios de aceitação?
2. **Impacto no Banco de Dados**:
   - É necessária nova tabela ou alteração de colunas?
   - Crie a migration correspondente com rollback e índices para foreign keys.
3. **Camada de Backend**:
   - Defina os DTOs com validação de schema.
   - Implemente o Repositório isolando as consultas parametrizadas.
   - Implemente a regra de negócio na camada de Serviço com transações se necessário.
   - Implemente o Controlador aplicando o middleware de permissão.
4. **Governança e Permissões**:
   - Crie as novas permissões no formato `modulo.recurso.acao`.
   - Adicione o registro na trilha de auditoria para ações mutáveis.
5. **Camada de Frontend & UX 2.0**:
   - Responda às 11 perguntas de UX antes de codificar (pensar como Product Designer).
   - Reutilize componentes visuais primitivos do shadcn/ui e Design Tokens.
   - Trate obrigatoriamente os **9 estados**: Default, Loading (Skeleton), Success, Empty, Error, Disabled, Readonly, Permission Denied, Offline/Unavailable.
   - Baseie decisões de tela no `codigo` do erro retornado pela API.

6. **Testes Automatizados**:
   - Escreva testes unitários para o Service e testes de integração para o Controller.
7. **Relatório**:
   - Informe os arquivos criados/alterados e os testes executados.
