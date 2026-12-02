import { useId } from "react";

// Campo de formulário com rótulo, ajuda e erro ligados por acessibilidade. tipo: texto | area | selecao | (qualquer type de input)
export function Campo({ rotulo, erro, ajuda, tipo = "text", opcoes = [], ...props }) {
  const id = useId();
  const descricao = erro ? `${id}-erro` : ajuda ? `${id}-ajuda` : undefined;
  const comuns = { id, className: "ui-campo__controle", "aria-invalid": erro ? true : undefined, "aria-describedby": descricao, ...props };
  return (
    <div className="ui-campo">
      <label htmlFor={id} className="ui-campo__rotulo">{rotulo}</label>
      {tipo === "area" ? <textarea rows={3} {...comuns} /> : tipo === "selecao" ? (
        <select {...comuns}>{opcoes.map((o) => <option key={o.valor} value={o.valor}>{o.rotulo}</option>)}</select>
      ) : <input type={tipo === "texto" ? "text" : tipo} {...comuns} />}
      {erro ? <p id={`${id}-erro`} className="ui-campo__erro" role="alert">{erro}</p> : ajuda ? <p id={`${id}-ajuda`} className="ui-campo__ajuda">{ajuda}</p> : null}
    </div>
  );
}

export function Interruptor({ rotulo, ...props }) {
  return (
    <label className="ui-interruptor">
      <input type="checkbox" role="switch" {...props} />
      <span>{rotulo}</span>
    </label>
  );
}
