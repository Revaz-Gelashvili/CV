import { useCallback, useState } from "react";
import { Routes, Route } from "react-router-dom";
import { LanguageProvider } from "./Language/LanguageContext";
import { ThemeProvider } from "./Theme/ThemeContext";
import Home from "./Pages/Home";
import Additional from "./Pages/Additional";
import Header from "./Components/Header/Header";
import Menu from "./Components/Header/Menu";

export default function App() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSideBar = useCallback(() => setIsOpen((v) => !v), []);
  const closeSideBar = useCallback(() => setIsOpen(false), []);

  return (
    <ThemeProvider>
      <LanguageProvider>
        <Header toggleSideBar={toggleSideBar} isOpen={isOpen} />
        <Menu isOpen={isOpen} onClose={closeSideBar} />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/additional" element={<Additional />} />
            {/* Any other path (e.g. the GitHub Pages sub-path /CV/) shows the CV. */}
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
      </LanguageProvider>
    </ThemeProvider>
  );
}
