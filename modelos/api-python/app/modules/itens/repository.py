"""Repositório: o único arquivo do módulo que fala com o banco.

Aqui é memória, para o exemplo rodar sem banco. Troque por SQLAlchemy mantendo os mesmos métodos.
"""
from datetime import UTC, datetime

from uuid_utils import uuid7


def _agora() -> str:
    return datetime.now(UTC).isoformat()


class ItensRepository:
    def __init__(self) -> None:
        self._itens: dict[str, dict] = {}
        for nome in ("Primeiro item", "Segundo item", "Terceiro item"):
            self.criar({"nome": nome, "descricao": "Exemplo para você apagar ou editar.", "ativo": True})

    def listar(self, q: str | None, page: int, page_size: int) -> tuple[list[dict], int]:
        todos = sorted(self._itens.values(), key=lambda i: i["id"], reverse=True)  # UUID v7: mais novo primeiro
        filtrados = [i for i in todos if not q or q.lower() in i["nome"].lower()]
        inicio = (page - 1) * page_size
        return filtrados[inicio : inicio + page_size], len(filtrados)

    def buscar(self, item_id: str) -> dict | None:
        return self._itens.get(item_id)

    def buscar_por_nome(self, nome: str) -> dict | None:
        return next((i for i in self._itens.values() if i["nome"].lower() == nome.lower()), None)

    def criar(self, dados: dict) -> dict:
        item = {"id": str(uuid7()), **dados, "criadoEm": _agora(), "atualizadoEm": _agora()}
        self._itens[item["id"]] = item
        return item

    def atualizar(self, item_id: str, dados: dict) -> dict | None:
        atual = self._itens.get(item_id)
        if atual is None:
            return None
        atual.update(dados, atualizadoEm=_agora())
        return atual

    def apagar(self, item_id: str) -> bool:
        return self._itens.pop(item_id, None) is not None
