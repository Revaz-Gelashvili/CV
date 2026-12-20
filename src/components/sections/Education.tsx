import type { CSSProperties } from "react";
import { usePauseOffscreen } from "@/hooks/usePauseOffscreen";
import { useTranslation } from "react-i18next";
import { education, softSkills } from "@/data/education";
import { useInView } from "@/hooks/useInView";
import { cn } from "@/lib/cn";
import { Award, GraduationCap } from "@/components/ui/Icons";
import { HangingTags } from "@/components/ui/HangingTags";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Education() {
  const { t } = useTranslation();
  const pauseRef = usePauseOffscreen<HTMLElement>();
  const line = useInView<HTMLOListElement>({ threshold: 0.15 });

  return (
    <section
      ref={pauseRef}
      id="education"
      aria-labelledby="education-title"
      className="py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="education-title"
          index="05"
          eyebrow={t("education.eyebrow")}
          title={t("education.title")}
          subtitle={t("education.subtitle")}
        />

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <ol
            ref={line.ref}
            className={cn("timeline relative space-y-5 pl-8 sm:pl-10", line.inView && "is-active")}
          >
            <span aria-hidden="true" className="timeline-line" />
            {education.map((item, i) => {
              const Icon = item.kind === "degree" ? GraduationCap : Award;
              const period =
                "from" in item
                  ? `${item.from} — ${"to" in item ? item.to : t("education.present")}`
                  : null;
              const current = "from" in item && !("to" in item);
              return (
                <Reveal as="li" key={item.id} delay={i * 90} className="relative">
                  <span
                    aria-hidden="true"
                    className="timeline-dot"
                    data-current={current || undefined}
                    style={{ "--i": i } as CSSProperties}
                  />
                  <article className="hub-card rounded-2xl p-5 sm:p-6">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.06] px-2.5 py-1 font-mono text-[0.68rem] tracking-wide text-white/60 uppercase">
                        <Icon className="h-3.5 w-3.5" />
                        {t(`education.${item.kind}`)}
                      </span>
                      {period && (
                        <span
                          className={
                            current
                              ? "rounded-full bg-indigo/25 px-2.5 py-1 font-mono text-[0.7rem] text-lavender"
                              : "rounded-full bg-white/[0.06] px-2.5 py-1 font-mono text-[0.7rem] text-white/55"
                          }
                        >
                          {period}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-3 text-lg font-semibold text-white sm:text-xl">
                      {t(`education.items.${item.id}.title`)}
                    </h3>
                    <p className="mt-1 text-sm text-lavender/85">
                      {t(`education.items.${item.id}.subtitle`)}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-white/55">
                      {t(`education.items.${item.id}.note`)}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </ol>

          <Reveal delay={150} className="lg:sticky lg:top-28">
            <div className="hang-card theme-dark relative overflow-hidden rounded-3xl p-6 sm:p-8">
              <div aria-hidden="true" className="hang-card-stars" />
              <HangingTags items={softSkills.map((k) => t(`education.soft.${k}`))} />
              <div className="relative mt-6 md:mt-0">
                <h3 className="text-[clamp(1.6rem,1.2rem+1.6vw,2.4rem)] leading-tight font-semibold text-white">
                  {t("education.soft.title")}
                </h3>
                <p className="mt-3 max-w-sm text-sm text-white/65 sm:text-base">
                  {t("education.soft.desc")}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
