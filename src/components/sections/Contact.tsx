import { useTranslation } from "react-i18next";
import type { CSSProperties } from "react";
import { socials } from "@/data/profile";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { brandColor } from "@/data/brands";
import { trackSpotlight } from "@/lib/spotlight";
import { ArrowUpRight } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";

export function Contact() {
  const { t } = useTranslation();
  return (
    <section id="contact" aria-labelledby="contact-title" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div
            onPointerMove={trackSpotlight}
            className="spotlight glass relative overflow-hidden rounded-[2rem] px-6 py-14 text-center sm:px-12 md:py-20"
          >
            <div
              aria-hidden="true"
              className="absolute -top-40 left-1/2 h-80 w-[40rem] max-w-full -translate-x-1/2 rounded-full bg-violet/30 blur-[100px]"
            />
            <p className="eyebrow relative mb-4">
              <span className="text-white/40">04 /</span> {t("header.link3")}
            </p>
            <h2
              id="contact-title"
              className="text-gradient relative mx-auto max-w-3xl pb-1 text-[clamp(2.1rem,1.4rem+3.2vw,4.25rem)] leading-[1.05] font-bold tracking-tight"
            >
              {t("contact.title")}
            </h2>
            <p className="relative mx-auto mt-5 max-w-xl text-base text-neutral-400 sm:text-lg">
              {t("contact.description")}
            </p>

            <ul className="relative mx-auto mt-12 grid max-w-4xl gap-3 min-[480px]:grid-cols-2 lg:grid-cols-5">
              {socials.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ "--brand": brandColor(s.icon) } as CSSProperties}
                    className="brand-card group flex h-full items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-3 text-left transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.06] lg:flex-col lg:items-center lg:p-5 lg:text-center"
                  >
                    <span className="brand-tile inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl">
                      <BrandIcon name={s.icon} className="h-5 w-5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold text-white">{s.name}</span>
                      <span className="block truncate font-mono text-xs text-white/45">
                        {s.handle}
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-white/40 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-lavender lg:hidden" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
