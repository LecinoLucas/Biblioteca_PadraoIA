from fastapi.testclient import TestClient

from app.main import create_app

cliente = TestClient(create_app(), raise_server_exceptions=False)


def test_saude_no_formato_do_contrato_e_request_id():
    r = cliente.get("/api/saude", headers={"X-Request-Id": "meu-id"})
    assert r.status_code == 200
    assert r.headers["x-request-id"] == "meu-id"
    corpo = r.json()
    assert corpo["success"] is True
    assert corpo["data"]["servico"] == "{{nome}}-api"


def test_erros_seguem_success_false_e_message():
    nao = cliente.get("/api/nao-existe")
    assert nao.status_code == 404
    assert nao.json() == {"success": False, "message": "Endereço não encontrado."}
    metodo = cliente.post("/api/saude", content="{ruim", headers={"Content-Type": "application/json"})
    assert metodo.status_code == 405
    assert metodo.json()["success"] is False
