import { useEffect, useRef } from "react";
import { Botao } from "./Botao.jsx";

// Janela (modal) sobre o <dialog> nativo: foco preso, Esc fecha, clique fora fecha. Para ações curtas (até ~6 campos).
export function Janela({ aberta, titulo, onFechar, children, rodape }) {
  const ref = useRef(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (aberta && !d.open) d.showModal();
    if (!aberta && d.open) d.close();
  }, [aberta]);
  return (
    <dialog ref={ref} className="ui-janela" onClose={onFechar} onClick={(e) => e.target === ref.current && onFechar()} aria-labelledby="ui-janela-titulo">
      {aberta && (
        <div className="ui-janela__corpo">
          <header className="ui-janela__topo">
            <h2 id="ui-janela-titulo">{titulo}</h2>
            <Botao variante="fantasma" onClick={onFechar} aria-label="Fechar">✕</Botao>
          </header>
          <div>{children}</div>
          {rodape && <footer className="ui-janela__rodape">{rodape}</footer>}
        </div>
      )}
    </dialog>
  );
}

// Confirmação de ação destrutiva: diz o que vai acontecer e pede um clique consciente.
export function Confirmar({ aberta, titulo, texto, rotuloConfirmar = "Apagar", carregando, onConfirmar, onFechar }) {
  return (
    <Janela aberta={aberta} titulo={titulo} onFechar={onFechar}
      rodape={<><Botao variante="secundario" onClick={onFechar}>Cancelar</Botao><Botao variante="perigo" carregando={carregando} onClick={onConfirmar}>{rotuloConfirmar}</Botao></>}>
      <p>{texto}</p>
    </Janela>
  );
}
