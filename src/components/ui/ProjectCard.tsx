import { useTranslation } from "react-i18next";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/cn";
import { trackSpotlight } from "@/lib/spotlight";
import { usePauseOffscreen } from "@/hooks/usePauseOffscreen";
import { ArrowUpRight, Code } from "./Icons";
import { ProjectCover } from "./ProjectCover";

export function ProjectCard({ project }: { project: Project }) {
  const { t } = useTranslation();
  const title = t(`projects.${project.id}.title`);
  const featured = project.featured === true;
  // Featured and wide cards share the side-by-side layout; wide mirrors it.
  const wide = project.wide === true && !featured;
  const row = featured || wide;
  // Each card pauses its cover animations while it is off-screen.
  const pauseRef = usePauseOffscreen<HTMLElement>();
  const url = new URL(project.live);
  const host = url.hostname.endsWith("github.io")
    ? `github.io/${url.pathname.split("/")[1] ?? ""}`
    : url.hostname.replace(/^www\./, "");

  return (
    <article
      ref={pauseRef}
      onPointerMove={trackSpotlight}
      className={cn(
        "spotlight glass group flex h-full flex-col overflow-hidden rounded-3xl p-3 transition-transform duration-500 sm:p-4",
        "hover:-translate-y-1",
        featured && "featured-card theme-dark border-indigo/40 sm:p-5 lg:flex-row lg:gap-6",
        wide && "sm:p-5 lg:flex-row-reverse lg:gap-6",
      )}
    >
      <div
        className={cn(
          "relative overflow-hidden rounded-2xl ring-1 ring-white/[0.08]",
          row && "lg:min-h-[16rem] lg:w-[46%] lg:shrink-0",
        )}
      >
        <ProjectCover
          kind={project.cover}
          label={host}
          featured={featured}
          className={cn(
            "aspect-[16/10] w-full transition-transform duration-700 group-hover:scale-[1.03]",
            row && "lg:absolute lg:inset-0 lg:aspect-auto lg:h-full",
          )}
        />
        {featured && (
          <span className="absolute top-3 left-3 rounded-full bg-gradient-to-r from-lavender to-violet px-3 py-1 font-mono text-[0.7rem] font-bold tracking-wider text-plum uppercase shadow-[0_0_20px_rgba(161,53,255,0.5)]">
            {t("projects.featured")}
          </span>
        )}
      </div>

      <div
        className={cn(
          "flex flex-1 flex-col px-2 pt-5 pb-2",
          row && "lg:max-w-xl lg:justify-center lg:px-0 lg:py-2",
        )}
      >
        <h3
          className={cn(
            "font-bold text-white",
            row ? "text-2xl sm:text-[1.75rem]" : "text-xl sm:text-2xl",
          )}
        >
          {/* Stretched link: the whole card opens the live site. */}
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="after:absolute after:inset-0 after:rounded-3xl after:content-[''] focus-visible:outline-none"
          >
            {title}
          </a>
        </h3>
        <p
          className={cn(
            "mt-3",
            featured ? "text-white/75" : "text-neutral-400",
            row ? "text-base sm:text-lg" : "text-sm sm:text-base",
          )}
        >
          {t(`projects.${project.id}.description`)}
        </p>

        {project.tags.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-lg border border-white/[0.08] bg-white/[0.04] px-2.5 py-1 font-mono text-[0.72rem] text-lavender/90"
              >
                {tag}
              </li>
            ))}
          </ul>
        )}

        <div
          className={cn(
            "mt-auto flex items-center gap-5 pt-6 text-sm font-semibold",
            row && "lg:mt-0",
          )}
        >
          <span className="inline-flex items-center gap-1.5 text-white transition-colors group-hover:text-lavender">
            {t("projects.live")}
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
          {project.repo && (
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${title} — ${t("projects.code")} (GitHub)`}
              className="relative z-10 inline-flex items-center gap-1.5 text-white/55 transition-colors hover:text-white"
            >
              <Code className="h-4 w-4" />
              {t("projects.code")}
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
