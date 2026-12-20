import { useEffect, useState } from "react";
import "./About.scss";
import { useTranslation } from "react-i18next";
import AboutBG from "../../assets/Images/about-bg.jpg";
import { socials } from "../../data/navigation";
import useReveal from "../../hooks/useReveal";

const localeMap = { en: "en-US", ru: "ru-RU", ka: "ka-GE" };

export default function About() {
  const { t, i18n } = useTranslation();
  const [time, setTime] = useState(() => new Date());
  const [ref, visible] = useReveal();

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="about py-20 md:py-28" id="about">
      <div
        ref={ref}
        className={`container-cv reveal grid items-center justify-items-center gap-12 lg:grid-cols-2 lg:gap-16 ${
          visible ? "is-visible" : ""
        }`}
      >
        <div className="order-2 w-full max-w-md lg:order-1 lg:justify-self-end">
          <div className="bg-profile relative aspect-[3/4] w-full overflow-hidden rounded-[20px]">
            <img
              src={AboutBG}
              alt=""
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/70 to-transparent" />
            <ul className="absolute inset-x-0 bottom-5 flex justify-center gap-2 px-3 sm:bottom-8 sm:gap-4">
              {socials.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.name}
                    className="social-link"
                  >
                    <img src={s.icon} alt="" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="abme-text order-1 flex max-w-xl flex-col items-center text-center lg:order-2 lg:items-start lg:text-left">
          <h2 className="section-title section-title-accent font-medium">
            {t("about.title")}
          </h2>
          <p className="description mt-8 text-white">{t("about.description")}</p>
          <div className="time mt-8 rounded-lg">
            <time dateTime={time.toISOString()}>
              {time.toLocaleTimeString(localeMap[i18n.language] || undefined)}
            </time>
          </div>
        </div>
      </div>
    </section>
  );
}
