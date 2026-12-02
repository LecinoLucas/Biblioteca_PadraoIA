"""Teste de contrato: o Schemathesis lê o OpenAPI da API e dispara centenas de entradas estranhas em todas as rotas.

Regra que vale SEMPRE: nenhuma entrada derruba a API (nada de 500) e todo erro segue { success: False, message }.
"""
import schemathesis

from app.main import create_app

schema = schemathesis.openapi.from_asgi("/api/openapi.json", create_app())


@schema.parametrize()
def test_nenhuma_entrada_derruba_a_api_e_todo_erro_segue_o_contrato(case):
    resposta = case.call()
    detalhe = f"{case.method} {case.path} devolveu {resposta.status_code}: {resposta.text[:200]}"
    assert resposta.status_code < 500, detalhe
    if resposta.status_code >= 400:
        corpo = resposta.json()
        assert corpo["success"] is False
        assert isinstance(corpo["message"], str) and corpo["message"]
