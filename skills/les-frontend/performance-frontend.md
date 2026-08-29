# Diretrizes de Performance de Frontend

> **Padrão**: Lucas Engineering Standard (LES) — Frontend

---

## 1. Estratégias Obrigatórias de Performance

1. **Code Splitting & Lazy Loading**: Carregar páginas e componentes pesados (gráficos, editores ricos de texto) via `React.lazy()` / Dynamic Imports.
2. **Debounce em Buscas**: Aplicar debounce de 300ms em campos de pesquisa para evitar requisições a cada caractere digitado.
3. **Evitar Re-renders Excessivos**:
   - Isolar estados mutáveis locais dentro do menor componente possível.
   - Utilizar `useMemo` e `useCallback` apenas quando houver cálculos pesados ou dependências de efeitos.
4. **Virtualização de Listas Longas**: Listagens com mais de 100 itens simultâneos na tela devem utilizar virtualização (ex: `@tanstack/react-virtual`).
5. **Otimização de Imagens**: Formatos modernos (WebP/AVIF), dimensões explícitas e carregamento sob demanda (`loading="lazy"`).
