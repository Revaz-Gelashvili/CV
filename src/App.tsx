import { useCallback, useState } from "react";
import { Route, Routes } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Starfield } from "@/components/canvas/Starfield";
import { SideDots } from "@/components/layout/SideDots";
import { CommandPalette } from "@/components/layout/CommandPalette";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { useModHotkey } from "@/hooks/useHotkey";
import Home from "@/pages/Home";
import NotFound from "@/pages/NotFound";

export default function App() {
  const { t } = useTranslation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  const toggleMenu = useCallback(() => setMenuOpen((v) => !v), []);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const openPalette = useCallback(() => setPaletteOpen(true), []);
  const closePalette = useCallback(() => setPaletteOpen(false), []);

  useModHotkey("k", () => setPaletteOpen((v) => !v));

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-lavender focus:px-4 focus:py-2 focus:font-semibold focus:text-plum"
      >
        {t("header.skip")}
      </a>
      <Starfield />
      <ScrollProgress />
      <Header menuOpen={menuOpen} onMenuToggle={toggleMenu} onOpenPalette={openPalette} />
      <MobileMenu open={menuOpen} onClose={closeMenu} onOpenPalette={openPalette} />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <SideDots />
      <CommandPalette open={paletteOpen} onClose={closePalette} />
    </>
  );
}
