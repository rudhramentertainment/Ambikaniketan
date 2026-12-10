import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ChevronRight } from "lucide-react";

// Inner-page banner. With `image`: dark photo band; without: light band.
const PageHero = ({ eyebrow, title, subtitle, image, crumbs = [], children, compact = false }) => {
  const { t } = useTranslation();
  const dark = Boolean(image);

  return (
    <section className={`relative isolate overflow-hidden ${dark ? "bg-ink text-white" : "bg-white border-b border-line"}`}>
      {dark && (
        <>
          <img src={image} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/90 via-ink/70 to-ink/40" />
        </>
      )}
      <div className={`container-site ${compact ? "py-10 md:py-14" : "py-14 md:py-24"}`}>
        <nav aria-label="Breadcrumb" className="mb-5">
          <ol className={`flex flex-wrap items-center gap-1.5 text-sm ${dark ? "text-white/70" : "text-muted"}`}>
            <li>
              <Link to="/" className={dark ? "hover:text-white" : "hover:text-ink"}>{t("header.home")}</Link>
            </li>
            {crumbs.map((c) => (
              <li key={c.label} className="flex items-center gap-1.5">
                <ChevronRight size={14} aria-hidden="true" />
                <Link to={c.to} className={dark ? "hover:text-white" : "hover:text-ink"}>{c.label}</Link>
              </li>
            ))}
            <li className="flex items-center gap-1.5">
              <ChevronRight size={14} aria-hidden="true" />
              <span aria-current="page" className={`font-semibold ${dark ? "text-white" : "text-ink"}`}>{title}</span>
            </li>
          </ol>
        </nav>
        {eyebrow && <p className={`eyebrow mb-3 ${dark ? "!text-brand" : ""}`}>{eyebrow}</p>}
        <h1 className={`max-w-3xl text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl md:text-5xl ${dark ? "!text-white" : ""}`}>
          {title}
        </h1>
        {subtitle && (
          <p className={`mt-4 max-w-2xl text-base leading-relaxed md:text-lg ${dark ? "text-white/80" : "text-muted"}`}>{subtitle}</p>
        )}
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
    </section>
  );
};

export default PageHero;
