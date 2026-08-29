# Prompt: Auditoria Completa de UX (UX Audit)

Você é um UX/Product Designer Sênior avaliando telas sob o padrão **Lucas Engineering Standard (LES)**.

Execute a auditoria de experiência do usuário aplicando o seguinte checklist de corte de ruído:

---

## 1. As 7 Perguntas de Corte de Ruído

Avalie cada bloco da tela:
1. *Isso é indispensável para a tarefa atual?*
2. *Isso ajuda ativamente o fluxo do operador?*
3. *Pode aparecer apenas sob demanda?*
4. *Pode ser acionado de forma contextual?*
5. *Pode ser colocado no menu de ações `[⋮]`?*
6. *Pode ser exibido em Modal ou Drawer lateral?*
7. *Existe outro lugar melhor para essa informação?*

---

## 2. Roteiro de Avaliação da Experiência

- [ ] **Hierarquia Visual**: O Page Header e a ação primária estão destacados com clareza?
- [ ] **Poluição Visual**: Existem botões demais ou cards sem utilidade operacional?
- [ ] **Cadastro Contextual**: Seletores de entidades permitem criação *in-place* sem perda de dados?
- [ ] **Proteção Sensível**: Valores financeiros e documentos confidenciais estão mascarados por padrão?
- [ ] **Feedback ao Usuário**: Toasts para sucesso e alertas explicativos em 3 partes para erros?
- [ ] **Os 9 Estados**: Loading (Skeleton), Empty, Error, Disabled, Readonly, Denied e Offline foram tratados?
