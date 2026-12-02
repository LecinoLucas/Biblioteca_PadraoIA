import { createContext, useCallback, useContext, useMemo, useState } from "react";

// Avisos rápidos (toast): confirmam uma ação ("Item salvo"). Quem explica um problema é o <Aviso> dentro da tela.
const Contexto = createContext(() => {});
export const useAviso = () => useContext(Contexto);

export function AvisosProvider({ children }) {
  const [fila, setFila] = useState([]);
  const avisar = useCallback((texto, tom = "sucesso") => {
    const id = crypto.randomUUID();
    setFila((f) => [...f, { id, texto, tom }]);
    setTimeout(() => setFila((f) => f.filter((x) => x.id !== id)), 4000);
  }, []);
  const valor = useMemo(() => avisar, [avisar]);
  return (
    <Contexto.Provider value={valor}>
      {children}
      <div className="ui-avisos" aria-live="polite">
        {fila.map((a) => <div key={a.id} className={`ui-avisos__item ui-avisos__item--${a.tom}`}>{a.texto}</div>)}
      </div>
    </Contexto.Provider>
  );
}
