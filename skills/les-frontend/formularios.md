# Diretrizes de Formulários e Validações

> **Padrão**: Lucas Engineering Standard (LES) — Frontend  
> **Stack**: React Hook Form + Zod + Tailwind

---

## 1. Princípios de Usabilidade em Formulários

1. **Labels Claras**: Todo input deve possuir um `<label>` visível com identificação de obrigatoriedade (`*`).
2. **Máscaras de Digitação**: Aplicar máscaras automáticas em CPF, CNPJ, Telefone, CEP, Moeda (`R$`) e Datas.
3. **Validação na Borda**: Validar dados no evento `onBlur` ou no `onSubmit`, evitando mensagens de erro agressivas enquanto o usuário ainda está digitando.
4. **Botão de Ação com Feedback**: Durante a submissão, o botão de envio exibe spinner e texto informativo (`"Salvando..."`), impedindo cliques duplicados.

---

## 2. Padrão de Mensagens de Erro em 3 Partes

Erros de validação e de API devem explicar com clareza a situação:

```text
1. O que aconteceu?      -> "O e-mail informado já está cadastrado."
2. Por que aconteceu?    -> "Já existe uma conta ativa associada a este endereço."
3. Como resolver?        -> "Tente recuperar a senha ou utilize outro e-mail."
```

❌ **Proibido**: Mensagens genéricas como `"Erro ao salvar"`, `"Dados inválidos"` ou códigos HTTP puros (`"Error 400"`).

---

## 3. Estrutura de Formulários Complexos

- Divida formulários com mais de 8 campos em seções lógicas com títulos (`Dados Pessoais`, `Endereço`, `Configurações de Cobrança`).
- Para cadastros muito extensos, utilize um componente de **Wizard / Stepper** em etapas numeradas com indicador de progresso.
