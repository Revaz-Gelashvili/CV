import "./Header.scss";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import LanguageBtn from "../../Language/Language.jsx";
import Avatar from "../../assets/Images/avatar.png";
import MenuIcon from "../../assets/svg/menu.svg";
import { navLinks } from "../../data/navigation";
import useActiveSection from "../../hooks/useActiveSection";

export default function Header({ toggleSideBar, isOpen }) {
  const { t } = useTranslation();
  const active = useActiveSection(navLinks.map((l) => l.id));
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`site-header sticky top-0 z-50 w-full text-white ${
        scrolled ? "is-scrolled" : ""
      }`}
    >
      <nav className="container-cv flex h-16 items-center justify-between gap-4 md:h-20">
        <a
          href="#hero"
          className="flex min-w-0 items-center gap-3 font-medium"
          aria-label={t("header.name")}
        >
          <img
            className="h-10 w-10 shrink-0 rounded-full md:h-12 md:w-12"
            src={Avatar}
            alt=""
            width="50"
            height="50"
          />
          <span className="myName truncate text-base sm:text-lg lg:text-xl">
            {t("header.name")}
          </span>
        </a>

        <ul className="hidden items-center gap-2 md:flex lg:gap-6">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className={`nav-link ${active === link.id ? "is-active" : ""}`}
                aria-current={active === link.id ? "true" : undefined}
              >
                {t(link.label)}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-3">
          <p className="myName hidden text-lg font-medium xl:block">
            {t("header.position")}
          </p>
          <LanguageBtn />
          <button
            type="button"
            onClick={toggleSideBar}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl md:hidden"
            aria-label="Menu"
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            <img className="h-8 w-8" src={MenuIcon} alt="" />
          </button>
        </div>
      </nav>
    </header>
  );
}
