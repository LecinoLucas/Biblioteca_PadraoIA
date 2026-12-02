"""Repositório: o único arquivo do módulo que fala com o banco.

Troque por SQLAlchemy + Alembic quando houver banco.
"""


class SaudeRepository:
    def banco_respondendo(self) -> bool:
        return True
