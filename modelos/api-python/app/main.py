"""Monta a API: identificador de requisição, módulos e erros no formato do contrato (docs/CONTRATO_API.md)."""
import logging
import uuid

from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from starlette.exceptions import HTTPException as StarletteHTTPException

from app.modules.saude import router as saude_router

log = logging.getLogger("{{nome}}-api")


def create_app() -> FastAPI:
    app = FastAPI(title="{{nome}}-api", docs_url="/api/docs", openapi_url="/api/openapi.json")

    @app.middleware("http")
    async def request_id(request: Request, call_next):
        request.state.request_id = request.headers.get("x-request-id") or str(uuid.uuid4())
        resposta = await call_next(request)
        resposta.headers["X-Request-Id"] = request.state.request_id
        return resposta

    @app.exception_handler(StarletteHTTPException)
    async def erro_http(_request: Request, exc: StarletteHTTPException):
        mensagem = "Endereço não encontrado." if exc.status_code == 404 else str(exc.detail)
        return JSONResponse(status_code=exc.status_code, content={"success": False, "message": mensagem})

    @app.exception_handler(RequestValidationError)
    async def erro_validacao(_request: Request, exc: RequestValidationError):
        primeiro = exc.errors()[0] if exc.errors() else {}
        campo = ".".join(str(p) for p in primeiro.get("loc", [])[1:])
        mensagem = f"{campo}: {primeiro.get('msg', 'dados inválidos')}" if campo else "Dados inválidos."
        return JSONResponse(status_code=422, content={"success": False, "message": mensagem})

    @app.exception_handler(Exception)
    async def erro_interno(request: Request, exc: Exception):
        request_id_atual = getattr(request.state, "request_id", None)
        contexto = {"request_id": request_id_atual, "path": request.url.path}
        log.error("erro interno", extra=contexto, exc_info=exc)
        corpo = {"success": False, "message": "Erro interno.", "requestId": request_id_atual}
        return JSONResponse(status_code=500, content=corpo)

    app.include_router(saude_router, prefix="/api/saude")
    return app


app = create_app()
