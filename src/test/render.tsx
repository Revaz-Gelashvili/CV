import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import i18n from "@/i18n";
import App from "@/App";
import { PerformanceProvider } from "@/perf/PerformanceProvider";

export async function renderApp(path = "/", lang: "en" | "ru" | "ka" = "en") {
  await i18n.changeLanguage(lang);
  return render(
    <PerformanceProvider initialTier="high">
      <MemoryRouter initialEntries={[path]}>
        <App />
      </MemoryRouter>
    </PerformanceProvider>,
  );
}
