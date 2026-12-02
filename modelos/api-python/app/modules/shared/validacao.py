"""Traduz os erros do Pydantic para mensagens em português (o padrão deles é em inglês)."""


def mensagem_de_validacao(erros: list[dict]) -> str:
    if not erros:
        return "Dados inválidos."
    erro = erros[0]
    campo = ".".join(str(p) for p in erro.get("loc", [])[1:]) or "campo"
    tipo = erro.get("type", "")
    ctx = erro.get("ctx", {})
    if tipo == "missing":
        return f"Informe o campo {campo}."
    if tipo == "string_too_short":
        return f"O campo {campo} precisa ter ao menos {ctx.get('min_length')} letras."
    if tipo == "string_too_long":
        return f"O campo {campo} pode ter até {ctx.get('max_length')} letras."
    if tipo in {"int_parsing", "int_type"}:
        return f"O campo {campo} precisa ser um número inteiro."
    if tipo in {"greater_than_equal", "less_than_equal"}:
        return f"O campo {campo} está fora do limite permitido."
    if tipo in {"bool_parsing", "bool_type"}:
        return f"O campo {campo} precisa ser verdadeiro ou falso."
    return f"O campo {campo} é inválido."
