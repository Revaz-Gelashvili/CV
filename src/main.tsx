import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./i18n";
import "./styles/index.css";
import "./styles/effects.scss";
import App from "./App";
import { getBasename } from "./lib/basename";
import { applyTier, classifyDevice, readSignals, readStoredMode } from "./lib/performance";
import { PerformanceProvider } from "./perf/PerformanceProvider";
import { applyTheme, followSystemTheme, readStoredTheme } from "./theme/theme";

// Pick the effect level before the first frame so weak devices never render heavy effects.
const storedMode = readStoredMode();
const initialTier = classifyDevice(readSignals());
applyTier(storedMode === "auto" ? initialTier : storedMode);
applyTheme(readStoredTheme(), false);
followSystemTheme();

const root = document.getElementById("root");
if (!root) throw new Error("#root element not found");

createRoot(root).render(
  <StrictMode>
    <PerformanceProvider initialTier={initialTier}>
      <BrowserRouter basename={getBasename(window.location.pathname)}>
        <App />
      </BrowserRouter>
    </PerformanceProvider>
  </StrictMode>,
);
