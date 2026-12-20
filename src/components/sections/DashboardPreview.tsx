import { useTranslation } from "react-i18next";
import { navLinks } from "@/data/navigation";
import { projects } from "@/data/projects";
import { skills } from "@/data/skills";
import { ArrowUpRight, Globe, Search } from "@/components/ui/Icons";
import { SkillChart } from "@/components/ui/SkillChart";
import { CountUp } from "@/components/ui/CountUp";
import { useInView } from "@/hooks/useInView";
import { cn } from "@/lib/cn";
import type { CSSProperties } from "react";
import { Monogram } from "@/components/ui/Monogram";

/**
 * Product-style "app window" summarising the portfolio. Every number comes
 * from the data modules, so it never drifts from the real content.
 */
export function DashboardPreview() {
  const { t } = useTranslation();
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.15 });
  const item = (i: number) => ({ className: "dash-item", style: { "--i": i } as CSSProperties });
  const featured = projects.find((p) => p.featured) ?? projects[0]!;
  const openSource = projects.filter((p) => p.repo).length;
  const topSkills = [...skills].sort((a, b) => b.level - a.level).slice(0, 4);
  const pillStyles = [
    "bg-gradient-to-r from-pink-500 to-fuchsia-500 text-white",
    "bg-white text-[#0b0b14]",
    "bg-white/10 text-white",
    "bg-[repeating-linear-gradient(135deg,rgba(255,255,255,0.12)_0_6px,rgba(255,255,255,0.04)_6px_12px)] text-white",
  ];

  const stats = [
    { value: projects.length, label: t("dashboard.projectsLive"), tone: "text-emerald-400" },
    { value: openSource, label: t("dashboard.withCode"), tone: "text-teal" },
    { value: skills.length, label: t("dashboard.technologies"), tone: "text-lavender" },
  ];

  return (
    <div
      ref={ref}
      className={cn("dashboard theme-dark relative rounded-[1.75rem] p-px", inView && "is-visible")}
    >
      <div className="relative overflow-hidden rounded-[1.7rem] bg-[#0c0c14]/90 p-4 backdrop-blur-xl sm:p-6">
        {/* Top bar */}
        <div {...item(0)}>
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 font-semibold text-white">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-indigo to-violet font-mono text-xs font-bold">
                RG
              </span>
              <span className="hidden sm:inline">revaz.dev</span>
            </div>
            <nav
              aria-label={t("dashboard.overview")}
              className="flex min-w-0 items-center gap-1 overflow-x-auto rounded-full border border-white/10 bg-white/[0.03] p-1 text-xs sm:text-sm"
            >
              <span className="rounded-full bg-white/10 px-3 py-1.5 whitespace-nowrap text-white">
                {t("dashboard.overview")}
              </span>
              {navLinks.map((l) => (
                <a
                  key={l.id}
                  href={`#${l.id}`}
                  className="hidden rounded-full px-3 py-1.5 whitespace-nowrap text-white/60 transition-colors hover:text-white md:block"
                >
                  {t(l.label)}
                </a>
              ))}
            </nav>
            <div className="flex items-center gap-2">
              <span className="hidden h-9 w-9 place-items-center rounded-full border border-white/10 text-white/60 sm:grid">
                <Search className="h-4 w-4" />
              </span>
              <Monogram className="h-9 w-9 text-[0.65rem] ring-2 ring-indigo/60" />
            </div>
          </div>
        </div>

        {/* Greeting + stats */}
        <div className="mt-6 flex flex-col gap-6 text-left lg:flex-row lg:items-end lg:justify-between">
          <div {...item(1)}>
            <p className="text-xl font-semibold text-white sm:text-2xl">{t("dashboard.welcome")}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {topSkills.map((s, i) => (
                <li key={s.name} className="flex flex-col gap-1">
                  <span className="text-[0.7rem] text-white/50">{s.name}</span>
                  <span
                    className={`rounded-full px-3 py-1 font-mono text-xs font-semibold ${pillStyles[i]}`}
                    style={{ minWidth: `${3 + s.level / 18}rem` }}
                  >
                    {s.level}%
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <dl
            className="dash-item grid grid-cols-3 gap-4 sm:gap-8"
            style={{ "--i": 2 } as CSSProperties}
          >
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse">
                <dt className="mt-1 text-[0.7rem] text-white/50 sm:text-xs">{s.label}</dt>
                <dd className={`text-3xl font-semibold tabular-nums sm:text-4xl ${s.tone}`}>
                  <CountUp value={s.value} />
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Panels */}
        <div className="mt-6 grid gap-3 text-left md:grid-cols-[0.9fr_1.6fr_1fr] md:gap-4">
          <div
            className="dash-item rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4"
            style={{ "--i": 3 } as CSSProperties}
          >
            <p className="text-sm font-medium text-white/80">{t("dashboard.summary")}</p>
            <ul className="mt-3 space-y-2">
              {projects.slice(1, 5).map((p) => (
                <li
                  key={p.id}
                  className="flex items-center justify-between gap-2 rounded-xl border border-white/[0.06] bg-white/[0.03] px-3 py-2 text-xs text-white/75"
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                    <span className="truncate">{t(`projects.${p.id}.title`)}</span>
                  </span>
                  <span className="rounded-full bg-white/10 px-2 py-0.5 font-mono text-[0.65rem]">
                    {p.tags[0] ?? "Web"}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div
            className="dash-item hidden rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4 sm:block"
            style={{ "--i": 4 } as CSSProperties}
          >
            <p className="text-sm font-medium text-white/80">{t("dashboard.levels")}</p>
            <SkillChart className="mt-3" />
          </div>

          <a
            href={featured.live}
            target="_blank"
            rel="noopener noreferrer"
            style={{ "--i": 5 } as CSSProperties}
            className="dash-item group relative flex flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-[#4f46e5] via-[#4338ca] to-[#2563eb] p-4 text-white shadow-[0_20px_50px_-15px_rgba(79,70,229,0.7)]"
          >
            <div className="flex items-start justify-between">
              <p className="text-sm font-semibold">{t("dashboard.now")}</p>
              <span className="grid h-7 w-7 place-items-center rounded-full bg-white/20 transition-transform group-hover:rotate-45">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-2 text-xs text-white/80">{t(`projects.${featured.id}.description`)}</p>
            <div className="mt-4 space-y-2">
              <span className="flex items-center justify-between rounded-xl bg-white px-3 py-2 text-xs font-semibold text-[#1e1b4b] shadow-lg">
                {new URL(featured.live).hostname.replace(/^www\./, "")}
                <Globe className="h-4 w-4 text-indigo" />
              </span>
              <span className="flex items-center justify-between rounded-xl bg-white/85 px-3 py-2 text-xs font-semibold text-[#1e1b4b] opacity-80">
                {t("dashboard.visit")}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
}
