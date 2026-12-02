# ADR-001: Adoção de Modular Monolith como Arquitetura Padrão

- **Status**: Aceito
- **Data**: 2026-08-29
- **Autores**: Lucas Engineering Standard Contributors
- **Módulo**: Global

---

## 1. Contexto
Novos sistemas frequentemente enfrentam a decisão entre iniciar com uma arquitetura monolítica tradicional ou decompor o domínio prematuramente em dezenas de microsserviços. Monólitos acoplados geram alto débito técnico, enquanto microsserviços prematuros adicionam custo desnecessário de infraestrutura e sobrecarga operacional.

## 2. Alternativas Avaliadas
- **Monólito Tradicional (Camadas Globais)**: Simples no início, mas tende a acoplamento excessivo entre domínios.
- **Microsserviços no Dia Zero**: Isolamento alto, mas enorme complexidade de rede, transações distribuídas e deploys concorrentes.
- **Modular Monolith**: Deploy único com fronteiras estritas entre módulos via contratos públicos.

## 3. Decisão
Adotamos o **Modular Monolith** como padrão padrão (H1). Os módulos comunicam-se via contratos públicos ou eventos internos, permitindo extração futura para serviços independentes apenas quando justificado por métricas reais (H2/H3).

## 4. Consequências
- **Positivas**: Deploy simples, consultas locais eficientes, fronteiras de código limpas, facilidade de onboarding.
- **Negativas**: Exige disciplina contínua de code review para impedir que módulos importem arquivos privados uns dos outros.
