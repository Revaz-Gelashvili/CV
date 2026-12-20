import type { CSSProperties } from "react";
import { usePauseOffscreen } from "@/hooks/usePauseOffscreen";
import { useTranslation } from "react-i18next";
import { spokenLanguages } from "@/data/education";
import { LANGUAGE_LOCALES } from "@/i18n/config";
import { useLanguage } from "@/i18n/useLanguage";
import { useNow } from "@/hooks/useNow";
import { CodeWindow } from "@/components/ui/CodeWindow";
import { Clock, GraduationCap, Languages, MapPin } from "@/components/ui/Icons";
import { Monogram } from "@/components/ui/Monogram";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SocialLinks } from "@/components/ui/SocialLinks";

const TIME_ZONE = "Asia/Tbilisi";

/** Developer "ID card": who, where, studies and languages, straight from the CV. */
function ProfileCard() {
  const { t } = useTranslation();
  return (
    <div className="profile-card relative rounded-[1.75rem] p-px">
      <div className="profile-inner relative overflow-hidden rounded-[1.7rem] p-6 sm:p-7">
        <div aria-hidden="true" className="profile-orbits" />
        <div className="relative flex items-center gap-4">
          <Monogram className="h-16 w-16 rounded-2xl text-xl sm:h-20 sm:w-20 sm:text-2xl" />
          <div className="min-w-0">
            <p className="text-xl font-bold text-white sm:text-2xl">{t("header.name")}</p>
            <p className="text-sm text-lavender/90">{t("about.card.role")}</p>
          </div>
        </div>

        <p className="relative mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          {t("about.card.status")}
        </p>

        <dl className="relative mt-6 space-y-4 text-sm">
          <div className="flex items-start gap-3">
            <dt className="profile-ico">
              <MapPin className="h-4 w-4" />
              <span className="sr-only">{t("about.card.location")}</span>
            </dt>
            <dd className="text-white/80">
              {t("about.card.location")} <span className="text-white/35">·</span>{" "}
              {t("about.card.age")}
            </dd>
          </div>
          <div className="flex items-start gap-3">
            <dt className="profile-ico">
              <GraduationCap className="h-4 w-4" />
              <span className="sr-only">{t("education.eyebrow")}</span>
            </dt>
            <dd className="text-white/80">{t("about.card.study")}</dd>
          </div>
          <div className="flex items-start gap-3">
            <dt className="profile-ico">
              <Languages className="h-4 w-4" />
              <span className="sr-only">{t("about.card.languages")}</span>
            </dt>
            <dd className="flex-1">
              <ul className="space-y-2.5">
                {spokenLanguages.map((l) => (
                  <li key={l.id}>
                    <div className="flex justify-between text-white/80">
                      <span>{t(`about.languages.${l.id}`)}</span>
                      <span className="font-mono text-xs text-white/45">
                        {t(l.level === 1 ? "about.level.native" : "about.level.b1")}
                      </span>
                    </div>
                    <span
                      className="lang-meter mt-1.5 block"
                      style={{ "--level": l.level } as CSSProperties}
                    >
                      <span />
                    </span>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>

        <SocialLinks className="relative mt-7 justify-start" />
      </div>
    </div>
  );
}

export function About() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const pauseRef = usePauseOffscreen<HTMLElement>();
  const now = useNow();

  return (
    <section ref={pauseRef} id="about" aria-labelledby="about-title" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="about-title"
          index="04"
          eyebrow={t("header.link4")}
          title={t("about.title")}
        />

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <Reveal className="mx-auto w-full max-w-md lg:max-w-none">
            <ProfileCard />
          </Reveal>

          <div className="flex min-w-0 flex-col gap-8">
            <Reveal delay={100}>
              <p className="text-center text-[clamp(1rem,0.92rem+0.45vw,1.25rem)] leading-[1.8] font-light tracking-wide text-white/85 lg:text-left">
                {t("about.description")}
              </p>
            </Reveal>
            <Reveal delay={200}>
              <CodeWindow />
            </Reveal>
            <Reveal delay={300} className="flex justify-center lg:justify-start">
              <div className="inline-flex items-center gap-3 rounded-xl border border-indigo/30 bg-indigo/10 px-4 py-2.5 text-white shadow-[0_0_36px_-6px_rgba(99,102,241,0.55)]">
                <Clock className="h-5 w-5 text-lavender" />
                <span className="text-sm font-medium text-white/70">{t("about.localTime")}</span>
                <time dateTime={now.toISOString()} className="font-mono font-semibold tabular-nums">
                  {now.toLocaleTimeString(LANGUAGE_LOCALES[language], { timeZone: TIME_ZONE })}
                </time>
                <span className="font-mono text-xs text-white/40">GMT+4</span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
