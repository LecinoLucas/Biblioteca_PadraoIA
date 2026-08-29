---
name: les-form-patterns
description: Padrão empresarial para formulários e validações do LES. Define uso de React Hook Form, Zod, máscaras, mensagens de erro em 3 partes e prevenção a duplo envio.
---

# Diretrizes de Formulários e Validações no LES

> **Padrão**: Lucas Engineering Standard (LES) — Frontend Foundation 2.1  
> **Stack Oficial**: React Hook Form + Zod

---

## 1. Princípios de Usabilidade em Formulários

1. **Validação na Borda (Não Agressiva)**: Validar campos no `onBlur` ou no `onSubmit`. Nunca exibir mensagens de erro vermelhas enquanto o usuário ainda está digitando pela primeira vez.
2. **Máscaras Estritas de Entrada**: Aplicar máscaras automáticas para CPF, CNPJ, Telefone, CEP e Moeda (`CurrencyInput`).
3. **Prevenção de Duplo Envio**: Ao submeter, o botão de ação principal deve desabilitar imediatamente e exibir feedback de carregamento (`"Salvando..."` com spinner).
4. **Agrupamento em Seções**: Formulários com mais de 6 campos devem ser divididos em seções lógicas com títulos e descrições claras.

---

## 2. Mensagens de Erro em 3 Partes

Toda mensagem de validação ou erro de API exibida no formulário deve responder:

```text
1. O que aconteceu?  ─► "O CPF informado já está cadastrado."
2. Por que aconteceu? ─► "Já existe um cliente ativo registrado com este documento."
3. O que fazer?       ─► "Verifique o número digitado ou acesse a ficha do cliente existente."
```

---

## 3. Estrutura Canônica de um Formulário LES

```tsx
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const clienteSchema = z.object({
  nome: z.string().min(3, 'O nome deve conter ao menos 3 caracteres.'),
  documento: z.string().min(11, 'Informe um CPF ou CNPJ válido.'),
  email: z.string().email('Informe um endereço de e-mail corporativo válido.'),
});

type ClienteFormData = z.infer<typeof clienteSchema>;

export function FormularioCliente({ onSalvar }: { onSalvar: (dados: ClienteFormData) => Promise<void> }) {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ClienteFormData>({
    resolver: zodResolver(clienteSchema),
    mode: 'onBlur',
  });

  return (
    <form onSubmit={handleSubmit(onSalvar)} className="space-y-4">
      {/* Campos com label, input e mensagem de erro inline */}
    </form>
  );
}
```
