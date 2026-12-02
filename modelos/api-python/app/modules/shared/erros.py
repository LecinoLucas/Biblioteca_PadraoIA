"""Erro de regra de negócio: o serviço levanta, o app converte em { success: False, message } com o status certo."""


class ErroDeRegra(Exception):
    def __init__(self, status: int, message: str) -> None:
        super().__init__(message)
        self.status = status
        self.message = message
