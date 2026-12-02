"""Rota: só HTTP. Valida a entrada (Pydantic), chama o serviço e responde no formato do contrato."""
from typing import Annotated

from fastapi import APIRouter, Depends

from app.modules.itens.schemas import AtualizarItem, CriarItem, FiltrosItens
from app.modules.itens.service import ItensService

router = APIRouter()
_service = ItensService()


@router.get("")
def listar(filtros: Annotated[FiltrosItens, Depends()]):
    return {"success": True, "data": _service.listar(filtros.q, filtros.page, filtros.pageSize)}


@router.get("/{item_id}")
def obter(item_id: str):
    return {"success": True, "data": _service.obter(item_id)}


@router.post("", status_code=201)
def criar(corpo: CriarItem):
    return {"success": True, "data": _service.criar(corpo.model_dump())}


@router.patch("/{item_id}")
def atualizar(item_id: str, corpo: AtualizarItem):
    return {"success": True, "data": _service.atualizar(item_id, corpo.model_dump(exclude_unset=True))}


@router.delete("/{item_id}")
def apagar(item_id: str):
    _service.apagar(item_id)
    return {"success": True}
