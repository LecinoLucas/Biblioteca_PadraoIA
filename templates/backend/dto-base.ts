import { z } from 'zod';

/**
 * Schema de exemplo para criação de fatura seguindo o LES
 */
export const CriarFaturaSchema = z.object({
  clienteId: z.string().uuid({ message: 'Identificador do cliente deve ser um UUID válido.' }),
  valorTotal: z.number().positive({ message: 'O valor total deve ser positivo.' }),
  dataVencimento: z.string().datetime({ message: 'Data de vencimento inválida.' }),
  descricao: z.string().min(3, { message: 'A descrição deve conter no mínimo 3 caracteres.' }).max(255),
  itens: z.array(
    z.object({
      itemDescricao: z.string().min(1),
      quantidade: z.number().int().positive(),
      valorUnitario: z.number().positive()
    })
  ).min(1, { message: 'A fatura deve conter pelo menos um item.' })
});

export type CriarFaturaDTO = z.infer<typeof CriarFaturaSchema>;
