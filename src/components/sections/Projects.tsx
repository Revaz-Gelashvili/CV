import { useTranslation } from "react-i18next";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";

export function Projects() {
  const { t } = useTranslation();
  return (
    <section id="projects" aria-labelledby="projects-title" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="projects-title"
          index="01"
          eyebrow={t("header.link2")}
          title={t("projects.title")}
          subtitle={t("projects.subtitle")}
        />
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {projects.map((p, i) => (
            <Reveal
              as="li"
              key={p.id}
              delay={(i % 3) * 90}
              className={cn(p.featured && "sm:col-span-2 lg:col-span-3")}
            >
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
