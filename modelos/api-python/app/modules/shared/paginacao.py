"""Paginação do contrato: ?page=1&pageSize=20 (máximo 100) -> { items, pagination }."""
import math


def paginar(items: list, total: int, page: int, page_size: int) -> dict:
    total_pages = max(1, math.ceil(total / page_size))
    pagination = {"page": page, "pageSize": page_size, "total": total, "totalPages": total_pages}
    return {"items": items, "pagination": pagination}
