// Tela de exemplo: toda tela trata os estados carregando, erro e pronto, e usa só o kit (src/ui).
import { useCallback, useEffect, useState } from "react";
import { chamar } from "./api.js";
import { Aviso, Botao, Carregando, Cartao } from "./ui/index.js";

export default function App() {
  const [estado, setEstado] = useState({ fase: "carregando" });
  const carregar = useCallback(async () => {
    setEstado({ fase: "carregando" });
    try {
      setEstado({ fase: "pronto", dados: await chamar("/saude") });
    } catch (erro) {
      setEstado({ fase: "erro", mensagem: erro.message });
    }
  }, []);
  useEffect(() => { carregar(); }, [carregar]);

  return (
    <main className="pagina">
      <h1>{{nome}}</h1>
      {estado.fase === "carregando" && <Carregando />}
      {estado.fase === "erro" && (
        <Aviso tom="erro" titulo="Não foi possível falar com a API">
          {estado.mensagem} <Botao onClick={carregar}>Tentar de novo</Botao>
        </Aviso>
      )}
      {estado.fase === "pronto" && (
        <Cartao titulo="Situação do sistema">
          <p>Serviço: {estado.dados.servico}</p>
          <p>Banco: {estado.dados.banco}</p>
        </Cartao>
      )}
    </main>
  );
}
