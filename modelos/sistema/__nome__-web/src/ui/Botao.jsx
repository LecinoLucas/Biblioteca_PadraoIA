export function Botao({ variante = "primario", ...props }) {
  return <button type="button" className={`ui-botao ui-botao--${variante}`} {...props} />;
}
