# 0001. Estrutura do sistema

- **Tipo:** sistema (LES v3): API e site em serviços separados, `{{nome}}-api` e `{{nome}}-web`.
- **API:** Node.js, módulos `rota → serviço → repositório`, erro no formato `{ success: false, message }`.
- **Site:** React, `tokens.css` e kit de componentes em `src/ui`; telas só usam o kit.
- **Por quê:** a API serve qualquer cliente (site, aplicativo, outro sistema) e cada lado muda e escala sem mexer no outro.
