// Os estados de qualquer tela: carregando (esqueleto), vazio e erro. Toda tela trata os três.
export function Esqueleto({ linhas = 4 }) {
  return (
    <div className="ui-esqueleto" role="status" aria-label="Carregando">
      {Array.from({ length: linhas }, (_, i) => <span key={i} className="ui-esqueleto__linha" />)}
    </div>
  );
}

export function EstadoVazio({ titulo, texto, acao }) {
  return (
    <div className="ui-vazio">
      <strong>{titulo}</strong>
      {texto && <p>{texto}</p>}
      {acao}
    </div>
  );
}
