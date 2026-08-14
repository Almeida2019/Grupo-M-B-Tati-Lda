/*
 * DESIGN: Industrial Precision
 * Crimson call-to-action band placed near the foot of inner pages.
 */
import { Link } from "wouter";
import { ArrowRight, Phone } from "lucide-react";
import { CONTACT } from "@/data/site";
import { useLanguage } from "@/contexts/LanguageContext";
import { TRANSLATIONS } from "@/lib/i18n";

interface CtaBandProps {
  title?: string;
  subtitle?: string;
}

export default function CtaBand({ title, subtitle }: CtaBandProps) {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];
  const resolvedTitle = title ?? t.ctaBand.defaultTitle;
  const resolvedSubtitle = subtitle ?? t.ctaBand.defaultSubtitle;

  return (
    <section className="bg-[oklch(0.38_0.18_22)] relative overflow-hidden">
      <div className="absolute inset-0 texture-grid opacity-40" />
      <div className="container relative z-10 py-16 md:py-20">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h2
              className="font-['Barlow_Condensed'] font-extrabold text-white leading-tight mb-3"
              style={{ fontSize: "clamp(2rem, 3.5vw, 3rem)" }}
            >
              {resolvedTitle}
            </h2>
            <p className="font-['Source_Sans_3'] text-white/80 text-base md:text-lg leading-relaxed">
              {resolvedSubtitle}
            </p>
          </div>
          <div className="flex flex-wrap gap-4 flex-shrink-0">
            <Link
              href="/contato"
              className="bg-white text-[oklch(0.38_0.18_22)] font-['Barlow_Condensed'] font-bold text-sm tracking-[0.2em] uppercase px-8 py-4 flex items-center gap-2 hover:bg-white/90 transition-colors group"
            >
              {t.ctaBand.contact}
              <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1.5" />
            </Link>
            <a
              href={`tel:${CONTACT.phones[0].replace(/\s/g, "")}`}
              className="border border-white/50 text-white font-['Barlow_Condensed'] font-semibold text-sm tracking-[0.2em] uppercase px-8 py-4 flex items-center gap-2 hover:bg-white/10 transition-colors"
            >
              <Phone size={16} />
              {t.ctaBand.callNow}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
