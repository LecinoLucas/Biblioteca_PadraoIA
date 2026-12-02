// Validação das bordas (zod). As mensagens já vão em português para o usuário.
import { z } from "zod";

const nome = z.string({ required_error: "Informe o nome." }).trim().min(2, "O nome precisa ter ao menos 2 letras.").max(80, "O nome pode ter até 80 letras.");
const descricao = z.string().trim().max(300, "A descrição pode ter até 300 letras.").optional();

export const criarItemSchema = z.object({ nome, descricao, ativo: z.boolean().default(true) });
export const atualizarItemSchema = criarItemSchema.partial();
export const listarItensSchema = z.object({
  q: z.string().trim().max(80).optional(),
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
});

/** Primeira mensagem de erro, no formato do contrato (docs/CONTRATO_API.md). */
export const primeiraMensagem = (erroZod) => erroZod.issues[0]?.message || "Dados inválidos.";
