export function Cartao({ titulo, children }) {
  return (
    <section className="ui-cartao">
      {titulo && <h2>{titulo}</h2>}
      {children}
    </section>
  );
}
