/*
 * DESIGN: Industrial Precision
 * Compact hero banner for inner pages: photo/overlay, eyebrow, title,
 * optional subtitle and breadcrumb. Diagonal clip echoes the homepage hero.
 */
import { Link } from "wouter";
import { ChevronRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { TRANSLATIONS } from "@/lib/i18n";

interface Crumb {
  label: string;
  path?: string;
}

interface PageHeroProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  image: string;
  crumbs?: Crumb[];
}

export default function PageHero({
  eyebrow,
  title,
  highlight,
  subtitle,
  image,
  crumbs = [],
}: PageHeroProps) {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];

  return (
    <section
      className="relative overflow-hidden"
      style={{
        clipPath: "polygon(0 0, 100% 0, 100% 90%, 0 100%)",
        marginBottom: "-1.5rem",
      }}
    >
      <div
        className="absolute inset-0 bg-cover bg-center animate-kenburns"
        style={{ backgroundImage: `url(${image})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[oklch(0.08_0.005_260)]/95 via-[oklch(0.10_0.005_260)]/85 to-[oklch(0.10_0.005_260)]/60" />
      <div className="absolute inset-0 texture-grid" />
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-[oklch(0.38_0.18_22)]" />

      <div className="container relative z-10 py-20 md:py-28 pb-24 md:pb-32">
        <div className="flex items-center gap-3 mb-5">
          <span className="block w-8 h-0.5 bg-[oklch(0.58_0.21_25)]" />
          <span className="font-['Barlow'] font-semibold text-[oklch(0.72_0.12_60)] text-xs md:text-sm tracking-[0.3em] uppercase">
            {eyebrow}
          </span>
        </div>

        <h1
          className="font-['Barlow_Condensed'] font-extrabold text-white leading-none mb-4"
          style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
        >
          {title}
          {highlight && (
            <>
              {" "}
              <span className="text-[oklch(0.58_0.21_25)]">{highlight}</span>
            </>
          )}
        </h1>

        {subtitle && (
          <p className="font-['Source_Sans_3'] text-white/70 text-base md:text-lg max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        )}

        {crumbs.length > 0 && (
          <nav className="flex items-center flex-wrap gap-1.5 mt-8 font-['Barlow'] text-xs tracking-wider uppercase">
            <Link
              href="/"
              className="text-white/50 hover:text-white transition-colors"
            >
              {t.pageHero.home}
            </Link>
            {crumbs.map((c, i) => (
              <span key={i} className="flex items-center gap-1.5">
                <ChevronRight size={12} className="text-[oklch(0.58_0.21_25)]" />
                {c.path && i < crumbs.length - 1 ? (
                  <Link
                    href={c.path}
                    className="text-white/50 hover:text-white transition-colors"
                  >
                    {c.label}
                  </Link>
                ) : (
                  <span className="text-white/80">{c.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}
      </div>
    </section>
  );
}
