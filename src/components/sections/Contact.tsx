import { useTranslation } from "react-i18next";
import { usePauseOffscreen } from "@/hooks/usePauseOffscreen";
import { socials } from "@/data/profile";
import { Reveal } from "@/components/ui/Reveal";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { BrandIcon } from "@/components/ui/BrandIcon";

/** Closing call-to-action under a spotlight beam rising from the bottom. */
export function Contact() {
  const { t } = useTranslation();
  const pauseRef = usePauseOffscreen<HTMLElement>();
  const telegram = socials.find((s) => s.icon === "telegram")!;

  return (
    <section
      ref={pauseRef}
      id="contact"
      aria-labelledby="contact-title"
      className="relative overflow-hidden pt-24 pb-40 md:pt-32 md:pb-56"
    >
      <div aria-hidden="true" className="contact-beam" />
      <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-8">
        <Reveal>
          <p className="eyebrow mb-4">
            <span className="text-white/40">06 /</span> {t("header.link3")}
          </p>
          <p className="font-semibold text-white/70">{t("header.name")}</p>
          <h2
            id="contact-title"
            className="mt-3 text-[clamp(2.2rem,1.4rem+3.6vw,4.5rem)] leading-[1.05] font-bold tracking-tight text-white"
          >
            {t("contact.title")}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base text-white/60 sm:text-lg">
            {t("contact.description")}
          </p>
        </Reveal>
        <Reveal delay={120} className="mt-10 flex flex-col items-center gap-8">
          <a
            href={telegram.href}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-pill btn-pill-primary btn-pill-lg"
          >
            <BrandIcon name="telegram" />
            {t("contact.cta")}
          </a>
          <SocialLinks className="justify-center" />
        </Reveal>
      </div>
    </section>
  );
}
