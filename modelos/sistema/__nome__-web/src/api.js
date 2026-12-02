// Fala com a API entendendo o contrato: { success, data } ou { success: false, message }.
export async function chamar(caminho, opcoes) {
  const resposta = await fetch(`/api${caminho}`, opcoes);
  const corpo = await resposta.json().catch(() => ({ success: false, message: "Resposta inesperada do servidor." }));
  if (!corpo.success) throw new Error(corpo.message || "Algo deu errado. Tente novamente.");
  return corpo.data;
}
