import { Route, Routes } from "react-router-dom";
import Inicio from "./paginas/Inicio.jsx";
import Itens from "./paginas/Itens.jsx";
import NaoEncontrado from "./paginas/NaoEncontrado.jsx";
import { Casca } from "./ui/index.js";

const MENU = [
  { para: "/", rotulo: "Início", fim: true },
  { para: "/itens", rotulo: "Itens" },
];

export default function App() {
  return (
    <Casca nome="{{nome}}" itens={MENU}>
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/itens" element={<Itens />} />
        <Route path="*" element={<NaoEncontrado />} />
      </Routes>
    </Casca>
  );
}
