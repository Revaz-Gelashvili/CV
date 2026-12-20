import "./Hero.scss";
import { useTranslation } from "react-i18next";
import Profile from "../../assets/Images/profile-hero.png";

export default function Hero() {
  const { t } = useTranslation();
  return (
    <section className="hero" id="hero">
      <div className="container-cv grid items-center gap-12 py-12 md:grid-cols-[1.1fr_0.9fr] md:gap-10 md:py-20 lg:gap-16">
        <div className="hero-text flex flex-col items-center gap-6 text-center md:items-start md:gap-8 md:text-left">
          <h1 className="hero-title font-semibold text-white">
            {t("hero.title")}
          </h1>
          <p className="max-w-xl text-lg font-medium text-neutral-400 sm:text-xl lg:text-2xl">
            {t("hero.description")}
          </p>
          <a
            href="https://github.com/Revaz-Gelashvili"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-accent h-14 w-full max-w-sm px-8 text-xl sm:h-16 sm:w-auto sm:min-w-72 sm:text-2xl lg:h-20 lg:text-3xl"
          >
            {t("hero.button")}
          </a>
        </div>

        <div className="hero-image flex justify-center md:justify-end">
          <img
            className="w-full max-w-[18rem] sm:max-w-sm lg:max-w-md xl:max-w-lg"
            src={Profile}
            alt={t("header.name")}
            width="526"
            height="715"
            fetchPriority="high"
          />
        </div>
      </div>
    </section>
  );
}
