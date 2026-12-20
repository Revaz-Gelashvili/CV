import { useTranslation } from "react-i18next";
import Photo from "@/assets/images/about.webp";
import { LANGUAGE_LOCALES } from "@/i18n/config";
import { useLanguage } from "@/i18n/useLanguage";
import { useNow } from "@/hooks/useNow";
import { CodeWindow } from "@/components/ui/CodeWindow";
import { Clock } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SocialLinks } from "@/components/ui/SocialLinks";

export function About() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const now = useNow();

  return (
    <section id="about" aria-labelledby="about-title" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="about-title"
          index="04"
          eyebrow={t("header.link4")}
          title={t("about.title")}
        />

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal className="mx-auto w-full max-w-sm lg:max-w-none">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[28px] bg-gradient-to-br from-violet/40 via-magenta/20 to-transparent blur-2xl"
              />
              <figure className="relative aspect-[3/4] overflow-hidden rounded-3xl shadow-[0_0_36px_1px_rgba(229,0,182,0.32)] ring-1 ring-white/10">
                <img
                  src={Photo}
                  alt={t("header.name")}
                  loading="lazy"
                  decoding="async"
                  width="900"
                  height="1344"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
                <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/80 to-transparent" />
                <figcaption className="absolute inset-x-0 bottom-5 flex justify-center px-3">
                  <SocialLinks className="justify-center" />
                </figcaption>
              </figure>
            </div>
          </Reveal>

          <div className="flex min-w-0 flex-col gap-8">
            <Reveal delay={100}>
              <p className="text-center text-[clamp(1.05rem,0.95rem+0.55vw,1.4rem)] leading-[1.8] font-light tracking-wide text-white/85 lg:text-left">
                {t("about.description")}
              </p>
            </Reveal>
            <Reveal delay={200}>
              <CodeWindow />
            </Reveal>
            <Reveal delay={300} className="flex justify-center lg:justify-start">
              <div className="inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-lavender to-violet px-4 py-2.5 font-bold text-plum shadow-[0_0_36px_1px_rgba(229,0,182,0.32)]">
                <Clock className="h-5 w-5" />
                <span className="text-sm font-semibold opacity-75">{t("about.localTime")}</span>
                <time dateTime={now.toISOString()} className="font-mono tabular-nums">
                  {now.toLocaleTimeString(LANGUAGE_LOCALES[language])}
                </time>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
