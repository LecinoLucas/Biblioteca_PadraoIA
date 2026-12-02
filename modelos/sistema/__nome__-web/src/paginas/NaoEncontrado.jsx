import { Link } from "react-router-dom";
import { EstadoVazio } from "../ui/index.js";

export default function NaoEncontrado() {
  return <EstadoVazio titulo="Página não encontrada" texto="O endereço não existe ou foi movido." acao={<Link to="/">Voltar ao início</Link>} />;
}
