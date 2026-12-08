// Botão "Como usar" para sistemas em React. Só chama o kit; os passos vêm do arquivo de dados do sistema.
// Passe o componente de botão do kit do sistema (src/ui) em `Botao`; sem ele usa o botão do navegador.
// `opcoes` (opcional): { urls: { script, driverCss, css } } quando o sistema empacota os arquivos com o Vite (ver docs/TOUR.md).
// Uso: <BotaoTour id="agenda" passos={TOURS.agenda} />   (id curto, sem espaço: guarda "já viu" por navegador)
import { useEffect } from "react";
import { iniciarTour, iniciarTourSePrimeiraVez } from "./tour.js";

export default function BotaoTour({ id, passos, abrirNaPrimeiraVez = false, rotulo = "Como usar", className = "", Botao = "button", opcoes = {} }) {
  useEffect(() => {
    if (!abrirNaPrimeiraVez) return undefined;
    // espera a tela desenhar antes de procurar os elementos marcados com data-tour
    const t = setTimeout(() => iniciarTourSePrimeiraVez(id, passos, opcoes), 600);
    return () => clearTimeout(t);
  }, [id, passos, abrirNaPrimeiraVez, opcoes]);

  return (
    <Botao type="button" className={className} onClick={() => iniciarTour(passos, { ...opcoes, id })} aria-label={`${rotulo}: tutorial desta tela`}>
      {rotulo}
    </Botao>
  );
}
