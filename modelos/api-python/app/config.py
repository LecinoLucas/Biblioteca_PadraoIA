"""Única porta de entrada da configuração: lê as variáveis de ambiente, dá o padrão e valida na subida.

O resto do código importa `config` daqui e nunca lê os.environ direto (LES-15).
"""
import os
from dataclasses import dataclass


@dataclass(frozen=True)
class Config:
    nivel_de_log: str = os.environ.get("LOG_LEVEL", "INFO")


config = Config()
