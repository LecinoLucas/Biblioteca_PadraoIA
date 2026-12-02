"""Única porta de entrada do módulo: outros módulos importam só `app.modules.saude`."""
from app.modules.saude.routes import router

__all__ = ["router"]
