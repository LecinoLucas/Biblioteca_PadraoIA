# Diretrizes de Governança de Engenharia

> **Padrão**: Lucas Engineering Standard (LES)  
> **Versão**: 1.0.0

---

## 1. Objetivos da Governança

A governança no LES assegura que os sistemas evoluam com estabilidade, conformidade regulatória (LGPD/GDPR), rastreabilidade técnica e controle sobre dependências e débitos técnicos.

---

## 2. Rastreabilidade e Decisões Técnicas

- **Architecture Decision Records (ADRs)**: Devem ser criados na pasta `docs/adrs/` para qualquer mudança estrutural relevante.
- **Commits Convencionais (Conventional Commits)**: O histórico de commits deve ser semântico (`feat:`, `fix:`, `refactor:`, `docs:`, `test:`, `chore:`).
- **Revisão de Código Obrigatória**: Nenhum código entra na branch principal sem aprovação em Pull Request e validação automática de CI.

---

## 3. Gestão de Dependências e Segurança de Terceiros

- **Auditoria de Vulnerabilidades no CI**: Executar ferramentas de SAST e SCA (ex: `npm audit`, `pip-audit`, Trivy, Snyk) a cada build.
- **Travamento de Versões**: Utilizar arquivos de lockfile (`package-lock.json`, `poetry.lock`, `requirements.txt` com hashes) commitados no repositório.
- **Política de Atualização**: Revisar e atualizar dependências regularmente para evitar obsolescência técnica.

---

## 4. Conformidade e Privacidade de Dados (LGPD/GDPR)

- **Consentimento e Finalidade**: Dados pessoais devem ser coletados estritamente para a finalidade comunicada ao titular.
- **Direito ao Esquecimento e Anonimização**: O sistema deve prever rotinas para exclusão definitiva ou anonimização de dados de titulares quando solicitado.
- **Minimização de Dados**: Coletar apenas os dados estritamente necessários para a operação.
