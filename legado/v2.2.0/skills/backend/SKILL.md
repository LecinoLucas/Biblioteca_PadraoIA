---
name: backend
description: Implementação de APIs RESTful, Services, Repositories e DTOs segundo o LES.
---

# Objetivo
Orientar a criação e manutenção de rotas, controladores, serviços de domínio e repositórios com alta qualidade e tipagem estrita.

# Quando Usar
- Implementação de novos endpoints de API e casos de uso de negócio.
- Refatoração ou correção de bugs na camada de servidor.

# Regras Específicas
- Código de negócio 100% em português (classes, métodos, variáveis).
- Respostas de erro obrigatoriamente no contrato unificado do LES (`sucesso`, `codigo`, `mensagem`, `detalhes`, `correlationId`).
- Paginação obrigatória em listagens (`pagina`, `limite`).
- Limite estrito de 500 linhas por arquivo (meta < 300).

# Processo Passo a Passo
1. **Criar DTOs / Schemas**: Definir tipos de entrada com validações na borda.
2. **Implementar Repositório**: Escrever métodos de persistência e consultas parametrizadas.
3. **Implementar Serviço**: Escrever a lógica de negócio, validações de regra e transações.
4. **Implementar Controlador**: Configurar rota HTTP, aplicar middlewares de auth/permissão e chamar o serviço.
5. **Escrever Testes Unitários e de Integração**: Cobrir caminhos felizes e exceções.

# Checklist de Verificação
- [ ] Todas as variáveis e métodos de negócio estão em português?
- [ ] O middleware global trata as exceções com o formato padronizado?
- [ ] As consultas SQL utilizam parâmetros para evitar injeção?
- [ ] O tamanho do arquivo está dentro do limite estipulado?

# Critérios de Conclusão
Endpoint funcional, tipado, testado e em conformidade com o padrão REST e contratos do LES.
