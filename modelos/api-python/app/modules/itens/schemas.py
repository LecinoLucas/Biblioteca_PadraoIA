"""Validação das bordas (Pydantic). Os erros viram mensagens em português em app/modules/shared/validacao.py."""
from typing import Annotated

from pydantic import BaseModel, Field, StringConstraints

Nome = Annotated[str, StringConstraints(strip_whitespace=True, min_length=2, max_length=80)]
Descricao = Annotated[str, StringConstraints(strip_whitespace=True, max_length=300)]


class CriarItem(BaseModel):
    nome: Nome
    descricao: Descricao = ""
    ativo: bool = True


class AtualizarItem(BaseModel):
    nome: Nome | None = None
    descricao: Descricao | None = None
    ativo: bool | None = None


class FiltrosItens(BaseModel):
    q: str | None = Field(default=None, max_length=80)
    page: int = Field(default=1, ge=1)
    pageSize: int = Field(default=20, ge=1, le=100)  # noqa: N815 (nome do contrato da API)
