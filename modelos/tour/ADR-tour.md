# {{NUMERO}}. Tutorial guiado do sistema com o kit de tour (driver.js)

- **Estado:** proposto. Vira **aceito** quando o dono confirmar. Origem: decisão do dono, 08/12/2026 ("o tutorial é para os sistemas, feito uma vez só e reaproveitado").
- **Tipo:** biblioteca de interface de terceiros (driver.js 1.14.0, MIT) já homologada no padrão; este ADR registra o uso **neste sistema**.

## Decisão
Este sistema usa o **kit de tour do padrão** (`modelos/tour/` da biblioteca): `tour.js`, `tour.css` e uma cópia de `driver.js@1.14.0`. Os passos ficam num arquivo de dados (`tour.passos.js`); as telas só marcam elementos com `data-tour="nome"` e mostram o botão "Como usar".

## Por quê
- Mostrar à pessoa como usar cada tela sem escrever e manter um tutorial diferente por sistema.
- O driver.js já cuida de teclado, foco e leitor de tela; o kit cuida de tema (tokens), textos em português e "já viu".

## Como entra
- Cópia com versão fixa em `public/vendor/driver.js/` (hashes em `LEIA-ME.md` da pasta), servida do próprio sistema: sem CDN e sem mudar a política de segurança.
- Carregado **só quando a pessoa pede** o tutorial (ou na primeira visita, se a tela pedir); nunca na primeira pintura.
- Se o sistema é aplicativo instalável (PWA): os arquivos de `public/vendor/driver.js/` e `public/tour/` entram na lista do cache **ou** o tutorial fica indisponível offline (o sistema segue normal). Decida e registre aqui: {{OFFLINE}}.

## Exceções ao padrão (LES), só para o código de terceiros
- `public/vendor/` fora da régua de tamanho, do verificador de cores e do lint (arquivo minificado de terceiros, não editado aqui).

## Consequências
- Atualizar a versão do driver.js é feito **na biblioteca**, uma vez, e copiado de novo para os sistemas.
- Mais um terceiro na cadeia de suprimentos, com versão fixa e licença guardada ao lado.
