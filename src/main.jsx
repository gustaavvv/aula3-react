// Importa o modo estrito do React (avisa sobre boas práticas)
import { StrictMode } from "react";

// Importa a função que conecta o React ao HTML
import { createRoot } from "react-dom/client";

// Importa o componente raiz da aplicação
import App from "./App.jsx";

// Importa o CSS global
import "./index.css";

// Seleciona o <div id="root"> do index.html e monta o App dentro dele
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);