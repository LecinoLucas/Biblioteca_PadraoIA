"""Única porta de entrada do módulo: outros módulos importam só `app.modules.itens`."""
from app.modules.itens.routes import router

__all__ = ["router"]
