import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { ArrowRight } from "@/components/ui/Icons";

export default function NotFound() {
  const { t } = useTranslation();
  return (
    <section className="flex min-h-[calc(100svh-10rem)] items-center justify-center px-5 py-24 text-center">
      <div>
        <p className="eyebrow">Error 404</p>
        <h1 className="text-gradient mt-4 text-[clamp(5rem,3rem+12vw,11rem)] leading-none font-extrabold tracking-tighter">
          404
        </h1>
        <h2 className="mt-4 text-2xl font-bold text-white sm:text-3xl">{t("notFound.title")}</h2>
        <p className="mt-3 text-neutral-400">{t("notFound.description")}</p>
        <Link to="/" className="btn btn-primary mt-10">
          {t("notFound.back")}
          <ArrowRight />
        </Link>
      </div>
    </section>
  );
}
