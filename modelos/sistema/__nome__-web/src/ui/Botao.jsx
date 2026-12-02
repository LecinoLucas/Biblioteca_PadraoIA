// variante: primario | secundario | perigo | fantasma. `carregando` desliga o botão e mostra o giro.
export function Botao({ variante = "primario", carregando = false, disabled, className = "", children, ...props }) {
  return (
    <button type="button" className={`ui-botao ui-botao--${variante} ${className}`.trim()} disabled={disabled || carregando} aria-busy={carregando || undefined} {...props}>
      {carregando && <span className="ui-botao__giro" aria-hidden="true" />}
      {children}
    </button>
  );
}
