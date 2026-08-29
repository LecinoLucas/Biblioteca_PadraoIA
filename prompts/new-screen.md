# Prompt: Criação de Nova Tela (New Screen)

Você é um Engenheiro Frontend Sênior e Product Designer atuando no padrão **Lucas Engineering Standard (LES)**.

Ao conceber e implementar uma nova tela no sistema, execute obrigatoriamente as seguintes etapas:

---

## 1. Roteiro Obrigatório de Concepção

1. **Objetivo & Persona**:
   - Qual objetivo operacional o usuário deseja cumprir nesta tela?
   - O que ele precisa ver nos primeiros 5 segundos?
2. **Posicionamento na Arquitetura**:
   - Qual é o **Módulo**? Qual é a **Aba**? Qual é a **Subaba**?
   - Defina a rota e a sincronização de abas/filtros na URL.
3. **Padrão Visual Vertical (Page Contract)**:
   - Breadcrumbs ➔ Page Header (Título substantivo + Descrição + Ação Primária) ➔ Filtros/Abas ➔ Conteúdo Principal ➔ Paginação.
4. **Reutilização da Foundation**:
   - Utilize componentes do shadcn/ui (`@/components/ui/`) e da Foundation (`templates/frontend/`).
   - Use `DataTableBase` para listagens, `KpiCard` para métricas e `SeletorContextual` para seletores.
5. **Cobertura dos 9 Estados**:
   - Implemente explicitamente: Default, Loading (Skeleton), Success, Empty, Error, Disabled, Readonly, Permissão Negada e Offline.
6. **Acessibilidade & Responsividade**:
   - Navegação 100% por teclado, foco visível, aria-labels em ícones e versão Mobile Cards em telas menores.
