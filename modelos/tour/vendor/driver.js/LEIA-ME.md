# driver.js 1.14.0 (código de terceiros, não editar)

- Origem: pacote npm `driver.js@1.14.0`, licença MIT (arquivo `LICENSE`). Decisão: `docs/decisoes/0002-driverjs-tutorial-guiado.md`.
- Arquivos copiados de `dist/` do pacote, sem alteração:
  - `driver.js.iife.js` SHA-256 `9ef0eb2b57694145f881c225e61c988df73c03da36f3b2b176de744c17cf1e0d`
  - `driver.css` SHA-256 `9b47907a54c7629054ff09e5fbb7bcd139d672f69efd39df47862f337a3f9a9e`
- O `.iife.js` cria `window.driver.js.driver`; precisa ser carregado como script comum, não como módulo.
- Para atualizar: `npm pack driver.js@<versão>`, copie os dois arquivos de `dist/`, atualize os hashes aqui e no ADR, rode `npm test` e `npm run test:a11y` (com o tutorial aberto).
