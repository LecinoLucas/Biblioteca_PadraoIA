// Única porta de entrada da configuração: lê as variáveis de ambiente, dá o padrão e valida na subida.
// O resto do código importa `config` daqui e nunca lê process.env direto (LES-15).
const porta = Number(process.env.PORT || 4000);
if (!Number.isInteger(porta) || porta < 1 || porta > 65535) throw new Error(`PORT inválida: ${process.env.PORT}`);

export const config = {
  porta,
  nivelDeLog: process.env.LOG_LEVEL || "info",
};
