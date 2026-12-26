import { useTranslation } from "react-i18next";
import { usePauseOffscreen } from "@/hooks/usePauseOffscreen";
import { projects } from "@/data/projects";
import { profile } from "@/data/profile";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { ArrowUpRight } from "@/components/ui/Icons";
import { cn } from "@/lib/cn";

/** Bento grid: full-width featured and wide cards, the rest in threes, a slim GitHub strip last. */
export function Projects() {
  const { t } = useTranslation();
  const pauseRef = usePauseOffscreen<HTMLElement>();
  return (
    <section
      ref={pauseRef}
      id="projects"
      aria-labelledby="projects-title"
      className="py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="projects-title"
          index="02"
          eyebrow={t("header.link2")}
          title={t("projects.title")}
          subtitle={t("projects.subtitle")}
        />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {projects.map((p, i) => (
            <Reveal
              as="li"
              key={p.id}
              delay={(i % 3) * 80}
              className={cn((p.featured || p.wide) && "sm:col-span-2 lg:col-span-3")}
            >
              <ProjectCard project={p} />
            </Reveal>
          ))}
          <Reveal as="li" className="sm:col-span-2 lg:col-span-3" delay={120}>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="github-tile group relative flex items-center justify-between gap-4 overflow-hidden rounded-3xl px-5 py-4 sm:px-6"
            >
              <span aria-hidden="true" className="github-tile-grid" />
              <span className="relative flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-white text-black">
                  <BrandIcon name="github" className="h-6 w-6" />
                </span>
                <span className="text-left">
                  <span className="block text-lg font-semibold text-white">GitHub</span>
                  <span className="block font-mono text-xs text-white/50">@Revaz-Gelashvili</span>
                </span>
              </span>
              <span className="relative grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/15 text-white transition-all group-hover:rotate-45 group-hover:border-indigo group-hover:bg-indigo">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </a>
          </Reveal>
        </ul>
      </div>
    </section>
  );
}
