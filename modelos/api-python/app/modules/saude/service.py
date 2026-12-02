"""Serviço: a regra de negócio. Fala com o repositório, nunca com o banco direto."""
from datetime import UTC, datetime

from app.modules.saude.repository import SaudeRepository


class SaudeService:
    def __init__(self, repo: SaudeRepository | None = None) -> None:
        self._repo = repo or SaudeRepository()

    def situacao(self) -> dict:
        return {
            "servico": "{{nome}}-api",
            "banco": "ok" if self._repo.banco_respondendo() else "fora",
            "horario": datetime.now(UTC).isoformat(),
        }
