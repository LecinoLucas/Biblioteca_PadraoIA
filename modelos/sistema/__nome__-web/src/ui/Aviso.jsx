export function Aviso({ tom = "info", titulo, children }) {
  return (
    <div role={tom === "erro" ? "alert" : "status"} className={`ui-aviso ui-aviso--${tom}`}>
      {titulo && <strong>{titulo}</strong>}
      <div>{children}</div>
    </div>
  );
}
