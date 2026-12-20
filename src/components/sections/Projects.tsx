import { useTranslation } from "react-i18next";
import { projects } from "@/data/projects";
import { profile } from "@/data/profile";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { ArrowUpRight } from "@/components/ui/Icons";
import { cn } from "@/lib/cn";

/** Bento grid: the featured project takes a 2×2 block, a GitHub card closes the grid. */
export function Projects() {
  const { t } = useTranslation();
  return (
    <section id="projects" aria-labelledby="projects-title" className="py-24 md:py-32">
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
              className={cn(p.featured && "sm:col-span-2 lg:row-span-2")}
            >
              <ProjectCard project={p} />
            </Reveal>
          ))}
          <Reveal as="li" className="sm:col-span-2" delay={120}>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group glass flex h-full min-h-40 items-center justify-between gap-6 rounded-3xl p-6 transition-colors hover:border-indigo/50 sm:p-8"
            >
              <span className="flex items-center gap-4">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white text-black">
                  <BrandIcon name="github" className="h-7 w-7" />
                </span>
                <span className="text-left">
                  <span className="block text-xl font-semibold text-white sm:text-2xl">GitHub</span>
                  <span className="block font-mono text-sm text-white/50">
                    github.com/Revaz-Gelashvili
                  </span>
                </span>
              </span>
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-white/15 text-white transition-all group-hover:rotate-45 group-hover:border-indigo group-hover:bg-indigo">
                <ArrowUpRight className="h-5 w-5" />
              </span>
            </a>
          </Reveal>
        </ul>
      </div>
    </section>
  );
}
