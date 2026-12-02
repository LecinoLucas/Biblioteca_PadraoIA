"""Serviço: a regra de negócio (nome único, 404). Não conhece HTTP nem banco."""
from app.modules.itens.repository import ItensRepository
from app.modules.shared.erros import ErroDeRegra
from app.modules.shared.paginacao import paginar


class ItensService:
    def __init__(self, repo: ItensRepository | None = None) -> None:
        self._repo = repo or ItensRepository()

    def _existente(self, item_id: str) -> dict:
        item = self._repo.buscar(item_id)
        if item is None:
            raise ErroDeRegra(404, "Item não encontrado.")
        return item

    def _nome_livre(self, nome: str, id_atual: str | None = None) -> None:
        outro = self._repo.buscar_por_nome(nome)
        if outro and outro["id"] != id_atual:
            raise ErroDeRegra(409, "Já existe um item com esse nome.")

    def listar(self, q: str | None, page: int, page_size: int) -> dict:
        items, total = self._repo.listar(q, page, page_size)
        return paginar(items, total, page, page_size)

    def obter(self, item_id: str) -> dict:
        return self._existente(item_id)

    def criar(self, dados: dict) -> dict:
        self._nome_livre(dados["nome"])
        return self._repo.criar(dados)

    def atualizar(self, item_id: str, dados: dict) -> dict:
        self._existente(item_id)
        if dados.get("nome"):
            self._nome_livre(dados["nome"], item_id)
        return self._repo.atualizar(item_id, dados)

    def apagar(self, item_id: str) -> None:
        self._existente(item_id)
        self._repo.apagar(item_id)
