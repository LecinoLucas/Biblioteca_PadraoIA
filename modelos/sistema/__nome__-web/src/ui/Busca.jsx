import { useEffect, useState } from "react";

// Campo de busca com atraso de 300 ms (não consulta a cada tecla).
export function Busca({ valor, onBuscar, placeholder = "Buscar..." }) {
  const [texto, setTexto] = useState(valor);
  useEffect(() => setTexto(valor), [valor]);
  useEffect(() => {
    if (texto === valor) return undefined;
    const t = setTimeout(() => onBuscar(texto), 300);
    return () => clearTimeout(t);
  }, [texto, valor, onBuscar]);
  return <input type="search" className="ui-campo__controle ui-busca" value={texto} placeholder={placeholder} aria-label={placeholder} onChange={(e) => setTexto(e.target.value)} />;
}
