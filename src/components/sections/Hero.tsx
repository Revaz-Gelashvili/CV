import { useRef } from "react";
import { usePauseOffscreen } from "@/hooks/usePauseOffscreen";
import { useTranslation } from "react-i18next";
import { profile } from "@/data/profile";
import { ParticleSphere } from "@/components/canvas/ParticleSphere";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { ArrowRight } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { SplitText } from "@/components/ui/SplitText";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { DashboardPreview } from "./DashboardPreview";

export function Hero() {
  const { t } = useTranslation();
  const pauseRef = usePauseOffscreen<HTMLElement>();
  const name = t("header.name");
  const accent = t("hero.accent");
  const first = name.replace(accent, "").trim();
  const sphereAnchor = useRef<HTMLDivElement>(null);
  const dashRef = useScrollProgress<HTMLDivElement>({ start: 1.05, end: 0.45 });

  return (
    <section
      ref={pauseRef}
      id="top"
      aria-labelledby="hero-title"
      className="relative overflow-hidden"
    >
      {/* Diagonal light beam */}
      <div aria-hidden="true" className="hero-beam" />

      <div className="relative mx-auto flex min-h-[calc(100svh-5rem)] max-w-7xl flex-col items-center justify-center px-5 pt-10 pb-16 text-center sm:px-8 md:pt-16">
        {/* Point-cloud sphere behind the headline; bursts apart on scroll */}
        <div
          ref={sphereAnchor}
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 aspect-square w-[min(115vw,46rem)] -translate-x-1/2 -translate-y-1/2"
        />
        {/* Outside the anchor: a transformed parent would trap the fixed canvas. */}
        <ParticleSphere anchor={sphereAnchor} />

        <Reveal className="relative">
          <p className="eyebrow !text-teal">{t("hero.eyebrow")}</p>
        </Reveal>

        <Reveal delay={80} className="relative mt-6 overflow-visible">
          <p className="text-lg font-medium text-white/60 sm:text-xl">{t("hero.greeting")}</p>
          <h1
            id="hero-title"
            aria-label={name}
            className="mt-2 text-[clamp(2.9rem,1.5rem+6.4vw,6.5rem)] leading-[1.02] font-bold tracking-tight text-white"
          >
            <SplitText text={first} delay={150} step={90} />{" "}
            <span className="text-gradient-accent">
              <SplitText text={accent} delay={300} step={90} />
            </span>
          </h1>
        </Reveal>

        <Reveal delay={380} className="relative mt-6 max-w-2xl">
          <h2 className="text-[clamp(1.2rem,0.95rem+1.1vw,1.75rem)] font-semibold text-white/90">
            {t("hero.title")}
          </h2>
          <p className="mt-4 text-base text-white/60 sm:text-lg">{t("hero.description")}</p>
        </Reveal>

        <Reveal
          delay={500}
          className="relative mt-9 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row"
        >
          <a href="#projects" className="btn-pill btn-pill-primary">
            {t("hero.button")}
            <ArrowRight />
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-pill btn-pill-ghost"
          >
            <BrandIcon name="github" />
            {t("hero.secondary")}
          </a>
        </Reveal>

        <a
          href="#stack"
          className="absolute bottom-6 left-5 hidden items-center gap-2 font-mono text-[0.7rem] tracking-[0.25em] text-white/40 uppercase transition-colors hover:text-white sm:left-8 sm:flex"
        >
          {t("hero.scroll")}
          <span className="scroll-cue" aria-hidden="true" />
        </a>
      </div>

      <div className="relative mx-auto max-w-6xl px-3 pb-20 sm:px-8 md:pb-28">
        <div ref={dashRef} className="dash-stage">
          <Reveal delay={450} className="dash-tilt">
            <DashboardPreview />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
