# Diretrizes de Modais, Dialogs e Drawers

> **Padrão**: Lucas Engineering Standard (LES) — Frontend

---

## 1. Matriz de Decisão: Quando Usar Modal vs Drawer

| Tipo de Componente | Cenários de Uso Adequados | Dimensões Típicas |
| :--- | :--- | :--- |
| **Modal / Dialog** | - Confirmações de ações destrutivas.<br>- Formulários curtos de cadastro rápido (< 6 campos).<br>- Seletores simples e avisos críticos. | Largura: `max-w-md` a `max-w-lg`. Centralizado na tela. |
| **Drawer / Sheet Lateral** | - Visualização de detalhes completos de um registro.<br>- Históricos de alterações e logs de auditoria.<br>- Painéis avançados de múltiplos filtros.<br>- Formulários complexos com várias seções. | Largura: `w-[450px]` a `w-[600px]` ancorado à direita. |

---

## 2. Anatomia Padrão de um Modal / Dialog

```text
┌────────────────────────────────────────────────────────┐
│ TÍTULO DO MODAL                                   [✕] │
│ Subtítulo explicativo curto                            │
├────────────────────────────────────────────────────────┤
│                                                        │
│ CONTEÚDO DO FORMULÁRIO OU MENSAGEM                     │
│ (Inputs com labels, validações inline ou alerta)       │
│                                                        │
├────────────────────────────────────────────────────────┤
│                          [Botão Cancelar] [Ação Prim.] │
└────────────────────────────────────────────────────────┘
```

---

## 3. Requisitos Obrigatórios de Acessibilidade e UX

1. **Fechamento Intuitivo**:
   - Pressionar a tecla `Esc` deve fechar o modal/drawer imediatamente.
   - Clicar no backdrop (área escura de fundo) deve fechar, a menos que haja formulário com dados preenchidos não salvos (neste caso, alertar sobre perda de dados).
2. **Focus Trap**: Ao abrir o modal, o foco do teclado deve ser capturado para dentro do modal e retornar ao botão disparador ao fechar.
3. **Bloqueio de Scroll**: O scroll da página de fundo (`body`) deve ser desabilitado enquanto o modal estiver aberto.
4. **Estado de Processamento**: Durante o envio da ação, o botão primário exibe spinner de loading e todos os inputs são desabilitados.
