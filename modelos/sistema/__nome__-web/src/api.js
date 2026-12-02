// Fala com a API entendendo o contrato: { success, data } ou { success: false, message }.
export async function chamar(caminho, { metodo = "GET", corpo } = {}) {
  let resposta;
  try {
    resposta = await fetch(`/api${caminho}`, {
      method: metodo,
      headers: corpo ? { "Content-Type": "application/json" } : undefined,
      body: corpo ? JSON.stringify(corpo) : undefined,
    });
  } catch {
    throw new Error("Sem conexão com o servidor. Verifique a internet e tente de novo.");
  }
  const json = await resposta.json().catch(() => ({ success: false, message: "Resposta inesperada do servidor." }));
  if (!json.success) throw new Error(json.message || "Algo deu errado. Tente novamente.");
  return json.data;
}

export const itens = {
  listar: ({ q = "", page = 1 } = {}) => chamar(`/itens?${new URLSearchParams({ q, page, pageSize: 10 })}`),
  criar: (dados) => chamar("/itens", { metodo: "POST", corpo: dados }),
  atualizar: (id, dados) => chamar(`/itens/${id}`, { metodo: "PATCH", corpo: dados }),
  apagar: (id) => chamar(`/itens/${id}`, { metodo: "DELETE" }),
};
