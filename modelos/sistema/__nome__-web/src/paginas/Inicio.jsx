import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { chamar } from "../api.js";
import { Aviso, Cartao, Esqueleto, Insignia } from "../ui/index.js";

export default function Inicio() {
  const [estado, setEstado] = useState({ fase: "carregando" });
  useEffect(() => {
    chamar("/saude").then((dados) => setEstado({ fase: "pronto", dados })).catch((e) => setEstado({ fase: "erro", mensagem: e.message }));
  }, []);
  return (
    <div className="pagina">
      <div className="pagina__topo">
        <div>
          <h1>Início</h1>
          <p>Visão geral do sistema.</p>
        </div>
      </div>
      {estado.fase === "carregando" && <Esqueleto linhas={2} />}
      {estado.fase === "erro" && <Aviso tom="erro" titulo="Não foi possível falar com a API">{estado.mensagem}</Aviso>}
      {estado.fase === "pronto" && (
        <Cartao titulo="Situação do sistema">
          <p>Serviço: <strong>{estado.dados.servico}</strong></p>
          <p>Banco: <Insignia tom={estado.dados.banco === "ok" ? "ok" : "erro"}>{estado.dados.banco}</Insignia></p>
        </Cartao>
      )}
      <Cartao titulo="Comece por aqui">
        <p className="texto-suave">A tela <Link to="/itens">Itens</Link> é o exemplo completo (listar, buscar, criar, editar e apagar). Copie o jeito dela para as suas telas.</p>
      </Cartao>
    </div>
  );
}
