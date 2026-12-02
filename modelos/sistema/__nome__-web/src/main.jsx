import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { registerSW } from "virtual:pwa-register";
import App from "./App.jsx";
import "./tokens.css";
import "./ui/base.css";
import "./ui/componentes.css";
import "./ui/casca.css";
import { AvisosProvider } from "./ui/index.js";

registerSW({ immediate: true }); // PWA: registra o service worker (abre sem internet e se atualiza sozinho)

createRoot(document.getElementById("raiz")).render(
  <BrowserRouter>
    <AvisosProvider>
      <App />
    </AvisosProvider>
  </BrowserRouter>,
);
