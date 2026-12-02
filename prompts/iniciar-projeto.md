# Prompt para iniciar um projeto com o LES (copie e cole na IA)

> Funciona no Claude Code, Codex e outras IAs que têm terminal. Troque o que está entre `<>`.

```
Vamos criar um sistema novo com o padrão LES v3.

1. Baixe e leia o padrão: https://github.com/LecinoLucas/Biblioteca_PadraoIA (comece pelo AGENTS.md e docs/PERFIS.md).
2. Tipo do projeto: SISTEMA (API + site em serviços separados). Linguagem da API: <node ou python>. Nome: <nome-do-sistema>.
3. NÃO monte a estrutura na mão: rode `node les/novo.mjs sistema <nome> --api <node|python>` e trabalhe em cima do que ele gerar.
4. Para qualquer biblioteca, versão ou comando: PESQUISE na documentação oficial ou rode o comando e mostre a saída. Não responda de memória nem invente nome de pacote.
5. Telas só com o kit de componentes (src/ui) e cores só por token. Se faltar componente ou token, crie no kit/tokens.css, nunca na tela.
6. Ao terminar cada etapa, rode `node les/les-check.mjs` e os testes, e me mostre a saída. Diga o que NÃO foi testado.
7. Se algo não estiver claro (tipo de projeto, linguagem, o que o sistema faz), PERGUNTE antes de criar arquivos.

O sistema deve fazer: <descreva em 2 ou 3 frases>.
```

## IA sem terminal (ex.: chat do Gemini)
Ela não consegue rodar o `novo.mjs`. Rode você mesmo no seu computador (`node les/novo.mjs sistema <nome>`), abra a pasta gerada e peça à IA para **continuar dentro dela**, colando o `AGENTS.md` do projeto no início da conversa.
