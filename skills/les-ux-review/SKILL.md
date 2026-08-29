---
name: les-ux-review
description: Padrão e roteiro de auditoria de UX e qualidade visual do LES. Elimina ruído cognitivo, valida informação progressiva e garante a Regra de Ouro de UX.
---

# Roteiro de Auditoria de UX e Qualidade Visual

> **Padrão**: Lucas Engineering Standard (LES) — Frontend Foundation 2.1  
> **Regra de Ouro**: *"A interface deve mostrar somente o que ajuda o usuário a executar a tarefa atual."*

---

## 1. As 7 Perguntas de Corte de Ruído

Antes de aprovar qualquer tela, submeta cada elemento visual ao teste:

1. **Isso é indispensável para a tarefa atual?** (Se não, remova).
2. **Isso ajuda ativamente o fluxo do operador?** (Se for distração, elimine).
3. **Pode aparecer apenas sob demanda?** (Se sim, mova para Drawer ou Popover).
4. **Pode ser acionado de forma contextual?** (Se sim, posicione próximo ao dado relevante).
5. **Pode ser colocado no menu `[⋮]`?** (Se for ação secundária, agrupe no menu).
6. **Pode ser exibido em Modal ou Drawer?** (Se for detalhe, retire da tela principal).
7. **Existe outro lugar melhor para essa informação?** (Se sim, realoque).

---

## 2. Checklist de Auditoria de UX (DoD de Design)

- [ ] **Hierarquia Visual**: O título da página e a ação primária são os elementos mais visíveis da tela?
- [ ] **Ações Secundárias**: As ações de linha em tabelas estão contidas no dropdown `[⋮]`?
- [ ] **Informação Progressiva**: A primeira dobra contém apenas os dados vitais de decisão?
- [ ] **Feedback Explicativo**: Os erros explicam *o que aconteceu / por que / como resolver*?
- [ ] **Valores Sensíveis**: Saldos financeiros e documentos possuem alternância `Mostrar`/`Ocultar`?
- [ ] **Cadastro In-Place**: Seletores de entidades permitem cadastrar novo registro sem perder o formulário pai?
- [ ] **Os 9 Estados**: Foram tratados Loading (Skeleton), Empty, Error, Disabled, Readonly, Permissão Negada e Offline?
