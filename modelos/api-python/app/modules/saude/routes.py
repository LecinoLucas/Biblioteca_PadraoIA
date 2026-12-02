"""Rota: só HTTP (lê o pedido, chama o serviço, responde). Nada de regra de negócio nem de banco aqui."""
from fastapi import APIRouter

from app.modules.saude.service import SaudeService

router = APIRouter()
_service = SaudeService()


@router.get("")
def situacao():
    return {"success": True, "data": _service.situacao()}
