import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Aviso } from "./Aviso.jsx";
import { Botao } from "./Botao.jsx";
import { useInstalar, useOnline, useTema } from "./tema.js";

// Estrutura da tela: menu lateral (no celular vira gaveta), cabeçalho com tema e instalação, aviso de offline.
export function Casca({ nome, itens, children }) {
  const [menuAberto, setMenuAberto] = useState(false);
  const { tema, alternar } = useTema();
  const { podeInstalar, instalar } = useInstalar();
  const online = useOnline();
  return (
    <div className="ui-casca">
      <aside className={`ui-casca__menu${menuAberto ? " ui-casca__menu--aberto" : ""}`}>
        <div className="ui-casca__marca">{nome}</div>
        <nav aria-label="Principal">
          {itens.map((i) => (
            <NavLink key={i.para} to={i.para} end={i.fim} className="ui-casca__link" onClick={() => setMenuAberto(false)}>{i.rotulo}</NavLink>
          ))}
        </nav>
      </aside>
      {menuAberto && <div className="ui-casca__fundo" onClick={() => setMenuAberto(false)} aria-hidden="true" />}
      <div className="ui-casca__lado">
        <header className="ui-casca__topo">
          <Botao variante="fantasma" className="ui-casca__hamburguer" aria-label="Abrir menu" aria-expanded={menuAberto} onClick={() => setMenuAberto(true)}>☰</Botao>
          <span className="ui-casca__espaco" />
          {podeInstalar && <Botao variante="secundario" onClick={instalar}>Instalar app</Botao>}
          <Botao variante="fantasma" onClick={alternar} aria-label={tema === "dark" ? "Usar tema claro" : "Usar tema escuro"}>{tema === "dark" ? "☀" : "☾"}</Botao>
        </header>
        {!online && <Aviso tom="aviso" titulo="Você está sem internet">Mostrando o que já foi carregado. Ao voltar, atualizamos sozinhos.</Aviso>}
        <main className="ui-casca__conteudo">{children}</main>
      </div>
    </div>
  );
}
