import { useTranslation } from "react-i18next";
import Portrait from "@/assets/images/profile-hero.webp";
import { projects } from "@/data/projects";
import { skills } from "@/data/skills";
import { profile } from "@/data/profile";
import { LANGUAGES } from "@/i18n/config";
import { ArrowRight } from "@/components/ui/Icons";
import { BrandIcon, type BrandName } from "@/components/ui/BrandIcon";
import { Reveal } from "@/components/ui/Reveal";
import { usePauseOffscreen } from "@/hooks/usePauseOffscreen";

const chips: { icon: BrandName; label: string; className: string }[] = [
  { icon: "react", label: "React", className: "top-[12%] -left-2 sm:left-0" },
  { icon: "typescript", label: "TypeScript", className: "top-[46%] -right-3 sm:-right-4" },
  { icon: "tailwind", label: "Tailwind", className: "bottom-[10%] left-[6%]" },
];

export function Hero() {
  const { t } = useTranslation();
  const portraitRef = usePauseOffscreen();

  const stats = [
    { value: projects.length, label: t("hero.stats.projects") },
    { value: skills.length, label: t("hero.stats.technologies") },
    { value: LANGUAGES.length, label: t("hero.stats.languages") },
  ];

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative flex min-h-[calc(100svh-4rem)] items-center md:min-h-[calc(100svh-4.5rem)]"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-14 px-5 py-14 sm:px-8 md:grid-cols-[1.15fr_0.85fr] md:gap-8 md:py-20 lg:gap-16">
        <div className="flex flex-col items-center text-center md:items-start md:text-left">
          <Reveal>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 font-mono text-xs text-white/75 backdrop-blur sm:text-sm">
              <span className="h-2 w-2 animate-pulse-dot rounded-full bg-violet" />
              <span className="text-lavender">&lt;</span>
              {t("header.position")}
              <span className="text-lavender">/&gt;</span>
            </span>
          </Reveal>

          <Reveal delay={80} className="mt-7">
            <p className="text-lg font-medium text-white/60 sm:text-xl">{t("hero.greeting")}</p>
            <h1
              id="hero-title"
              className="text-gradient mt-1 pb-2 text-[clamp(2.75rem,1.6rem+5.2vw,5.75rem)] leading-[1] font-extrabold tracking-tight"
            >
              {t("header.name")}
            </h1>
          </Reveal>

          <Reveal delay={160} className="mt-5">
            <h2 className="text-[clamp(1.35rem,1rem+1.6vw,2.25rem)] leading-tight font-semibold text-white">
              {t("hero.title")}
            </h2>
          </Reveal>

          <Reveal delay={240} className="mt-5 max-w-xl">
            <p className="text-base text-neutral-400 sm:text-lg lg:text-xl">
              {t("hero.description")}
            </p>
          </Reveal>

          <Reveal delay={320} className="mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <a href="#projects" className="btn btn-primary w-full sm:w-auto">
              {t("hero.button")}
              <ArrowRight />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost w-full sm:w-auto"
            >
              <BrandIcon name="github" />
              {t("hero.secondary")}
            </a>
          </Reveal>

          <Reveal delay={400} className="mt-12 w-full max-w-md md:max-w-none">
            <dl className="grid grid-cols-3 divide-x divide-white/10 rounded-2xl border border-white/[0.08] bg-white/[0.02] py-4 backdrop-blur md:max-w-md">
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse items-center px-2 text-center">
                  <dt className="mt-1 text-xs text-white/50 sm:text-sm">{s.label}</dt>
                  <dd className="text-gradient text-3xl font-bold tabular-nums sm:text-4xl">
                    {s.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal delay={200} className="flex justify-center md:justify-end">
          <div ref={portraitRef} className="portrait w-full max-w-[17rem] sm:max-w-sm lg:max-w-md">
            <img
              src={Portrait}
              alt={t("header.name")}
              width="526"
              height="715"
              fetchPriority="high"
              className="relative animate-float drop-shadow-[0_0_50px_rgba(161,53,255,0.25)]"
            />
            {chips.map((c, i) => (
              <span
                key={c.label}
                className={`glass absolute flex animate-float items-center gap-2 rounded-xl bg-ink/60 px-3 py-2 text-xs font-semibold text-white shadow-lg sm:text-sm ${c.className}`}
                style={{ animationDelay: `${-i * 2.3}s` }}
              >
                <BrandIcon name={c.icon} colored className="h-4 w-4 sm:h-5 sm:w-5" />
                {c.label}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
