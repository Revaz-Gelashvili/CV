import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./i18n";
import "./styles/index.css";
import "./styles/effects.scss";
import App from "./App";
import { getBasename } from "./lib/basename";

const root = document.getElementById("root");
if (!root) throw new Error("#root element not found");

createRoot(root).render(
  <StrictMode>
    <BrowserRouter basename={getBasename(window.location.pathname)}>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
