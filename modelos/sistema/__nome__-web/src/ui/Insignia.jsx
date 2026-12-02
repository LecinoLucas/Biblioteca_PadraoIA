export function Insignia({ tom = "neutro", children }) {
  return <span className={`ui-insignia ui-insignia--${tom}`}>{children}</span>;
}
