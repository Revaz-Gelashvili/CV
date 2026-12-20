import "./Header.scss";
import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import Close from "../../assets/svg/close.svg";
import { navLinks, socials } from "../../data/navigation";

export default function Menu({ isOpen, onClose }) {
  const { t } = useTranslation();
  const closeRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    document.body.classList.add("menu-open");
    closeRef.current?.focus();

    const onKey = (e) => e.key === "Escape" && onClose();
    // Close if the viewport grows to the desktop layout.
    const mq = window.matchMedia("(min-width: 768px)");
    const onMq = (e) => e.matches && onClose();

    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      document.body.classList.remove("menu-open");
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [isOpen, onClose]);

  return (
    <>
      <div
        onClick={onClose}
        aria-hidden="true"
        className={`fixed inset-0 z-60 bg-black/60 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <aside
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!isOpen}
        className={`mobile-menu fixed top-0 left-0 z-70 flex h-dvh w-[min(20rem,85vw)] flex-col transition-transform duration-500 ease-in-out md:hidden ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between px-5">
          <span className="text-lg font-medium text-lavender">
            {t("header.position")}
          </span>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl"
            aria-label="Close"
          >
            <img src={Close} alt="" className="h-8 w-8" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-6 pt-8">
          <ul>
            {navLinks.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`} onClick={onClose} className="mobile-link">
                  {t(link.label)}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <ul className="flex flex-wrap gap-3 px-6 pb-8">
          {socials.map((s) => (
            <li key={s.name}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.name}
                className="inline-flex h-11 w-11 items-center justify-center transition-transform hover:scale-110"
              >
                <img src={s.icon} alt="" className="h-9 w-9" />
              </a>
            </li>
          ))}
        </ul>
      </aside>
    </>
  );
}
