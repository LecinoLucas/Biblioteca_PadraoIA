// Paginação do contrato: ?page=1&pageSize=20 (máximo 100) -> { items, pagination }.
export function paginar(items, total, { page, pageSize }) {
  return { items, pagination: { page, pageSize, total, totalPages: Math.max(1, Math.ceil(total / pageSize)) } };
}
