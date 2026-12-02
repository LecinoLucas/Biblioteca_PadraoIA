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


def test_itens_criar_listar_editar_apagar_e_erros_no_contrato():
    lista = cliente.get("/api/itens?pageSize=2").json()
    assert lista["success"] is True and len(lista["data"]["items"]) == 2
    assert set(lista["data"]["pagination"]) == {"page", "pageSize", "total", "totalPages"}

    criado = cliente.post("/api/itens", json={"nome": "Meu item"})
    assert criado.status_code == 201
    item = criado.json()["data"]
    assert item["id"][14] == "7", "id é UUID v7"

    assert cliente.post("/api/itens", json={"nome": "Meu item"}).status_code == 409
    invalido = cliente.post("/api/itens", json={"nome": "a"})
    assert invalido.status_code == 422
    assert invalido.json() == {"success": False, "message": "O campo nome precisa ter ao menos 2 letras."}

    editado = cliente.patch(f"/api/itens/{item['id']}", json={"nome": "Nome novo"}).json()
    assert editado["data"]["nome"] == "Nome novo"
    assert cliente.get("/api/itens?q=nome novo").json()["data"]["pagination"]["total"] == 1

    assert cliente.delete(f"/api/itens/{item['id']}").status_code == 200
    sumiu = cliente.get(f"/api/itens/{item['id']}")
    assert sumiu.status_code == 404
    assert sumiu.json() == {"success": False, "message": "Item não encontrado."}


def test_traducao_das_mensagens_de_validacao_para_portugues():
    from app.modules.shared.validacao import mensagem_de_validacao

    base = {"loc": ("body", "nome")}
    assert mensagem_de_validacao([]) == "Dados inválidos."
    assert mensagem_de_validacao([{**base, "type": "missing"}]) == "Informe o campo nome."
    assert "ao menos 2" in mensagem_de_validacao([{**base, "type": "string_too_short", "ctx": {"min_length": 2}}])
    assert "até 80" in mensagem_de_validacao([{**base, "type": "string_too_long", "ctx": {"max_length": 80}}])
    assert "número inteiro" in mensagem_de_validacao([{**base, "type": "int_parsing"}])
    assert "limite" in mensagem_de_validacao([{**base, "type": "greater_than_equal"}])
    assert "verdadeiro ou falso" in mensagem_de_validacao([{**base, "type": "bool_parsing"}])
    assert "inválido" in mensagem_de_validacao([{**base, "type": "algo_novo"}])
