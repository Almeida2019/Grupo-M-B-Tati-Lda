/*
 * DESIGN: Industrial Precision
 * On-brand 404 — charcoal backdrop, oversized crimson code, quick links back.
 */
import { Link } from "wouter";
import { Home, ArrowRight } from "lucide-react";
import { NAV_ITEMS } from "@/data/site";
import { useLanguage } from "@/contexts/LanguageContext";
import { TRANSLATIONS } from "@/lib/i18n";

export default function NotFound() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];
  const navItems = NAV_ITEMS[lang];

  return (
    <section className="relative min-h-[80vh] flex items-center bg-[oklch(0.16_0.005_260)] overflow-hidden">
      <div className="absolute inset-0 texture-grid" />
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-[oklch(0.38_0.18_22)]" />
      <div className="container relative z-10 py-20 text-center">
        <div
          className="font-['Barlow_Condensed'] font-extrabold text-[oklch(0.58_0.21_25)] leading-none mb-4"
          style={{ fontSize: "clamp(6rem, 20vw, 14rem)" }}
        >
          404
        </div>
        <h1 className="font-['Barlow_Condensed'] font-extrabold text-white text-3xl md:text-4xl mb-4">
          {t.notFound.title}
        </h1>
        <p className="font-['Source_Sans_3'] text-white/60 text-base max-w-md mx-auto mb-10">
          {t.notFound.text}
        </p>

        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-[oklch(0.38_0.18_22)] hover:bg-[oklch(0.48_0.20_22)] text-white font-['Barlow_Condensed'] font-bold text-sm tracking-[0.2em] uppercase px-8 py-4 transition-colors mb-12"
        >
          <Home size={16} />
          {t.notFound.backHome}
        </Link>

        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 max-w-lg mx-auto">
          {navItems.filter((i) => i.path !== "/").map((item) => (
            <Link
              key={item.path}
              href={item.path}
              className="group inline-flex items-center gap-1.5 font-['Barlow'] text-white/50 hover:text-white text-sm tracking-wider uppercase transition-colors"
            >
              {item.label}
              <ArrowRight size={13} className="text-[oklch(0.58_0.21_25)] transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
