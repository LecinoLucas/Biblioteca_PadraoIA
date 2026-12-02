// Erro de regra de negócio: o serviço lança, o app converte em { success: false, message } com o status certo.
export class ErroDeRegra extends Error {
  constructor(status, message) {
    super(message);
    this.name = "ErroDeRegra";
    this.status = status;
  }
}
