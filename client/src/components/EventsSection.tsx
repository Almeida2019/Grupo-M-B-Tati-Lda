/*
 * DESIGN: Industrial Precision
 * Home events teaser — announcement cards linking to their detail pages.
 * Dark background, crimson accents, blueprint texture.
 */
import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { Calendar, ArrowRight, Megaphone } from "lucide-react";
import { EVENTS } from "@/data/site";
import { useLanguage } from "@/contexts/LanguageContext";
import { TRANSLATIONS } from "@/lib/i18n";

export default function EventsSection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];
  const events = EVENTS[lang];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="eventos" className="bg-[oklch(0.16_0.005_260)] py-24 relative overflow-hidden">
      <div className="absolute inset-0 texture-grid" />
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 w-96 h-96 border-2 border-white transform rotate-45 translate-x-48 -translate-y-48" />
        <div className="absolute bottom-0 left-0 w-64 h-64 border border-white transform rotate-12 -translate-x-32 translate-y-32" />
      </div>

      <div className="container relative z-10" ref={ref}>
        <div className={`mb-16 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="block w-12 h-0.5 bg-[oklch(0.58_0.21_25)] mb-4" />
          <p className="font-['Barlow'] font-semibold text-[oklch(0.72_0.12_60)] text-sm tracking-[0.3em] uppercase mb-2">
            {t.eventsSection.eyebrow}
          </p>
          <h2
            className="font-['Barlow_Condensed'] font-extrabold text-white leading-none"
            style={{ fontSize: "clamp(2.5rem, 4vw, 3.5rem)" }}
          >
            {t.eventsSection.titlePlain} <span className="text-[oklch(0.58_0.21_25)]">{t.eventsSection.titleHighlight}</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {events.map((item, index) => (
            <Link
              key={item.slug}
              href={`/eventos/${item.slug}`}
              className={`relative block bg-[oklch(0.22_0.005_260)] border border-white/10 hover:border-[oklch(0.38_0.18_22)]/50 p-8 group transition-all duration-500 hover:bg-[oklch(0.24_0.005_260)] ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${(index + 1) * 150}ms` }}
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <Megaphone size={14} className="text-[oklch(0.62_0.20_25)]" />
                  <span className="font-['Barlow'] font-semibold text-[oklch(0.62_0.20_25)] text-xs tracking-wider uppercase">
                    {item.category}
                  </span>
                </div>
                <span className="bg-[oklch(0.38_0.18_22)] text-white text-xs font-['Barlow_Condensed'] font-bold tracking-widest uppercase px-3 py-1">
                  {item.tag}
                </span>
              </div>

              <div className="flex items-center gap-2 mb-3">
                <Calendar size={12} className="text-white/40" />
                <span className="font-['Source_Sans_3'] text-white/40 text-xs">{item.date}</span>
              </div>

              <h3 className="font-['Barlow_Condensed'] font-bold text-white text-xl mb-4 leading-tight">
                {item.title}
              </h3>

              <p className="font-['Source_Sans_3'] text-white/60 text-sm leading-relaxed mb-6">
                {item.description}
              </p>

              <div className="flex items-center gap-2 text-[oklch(0.62_0.20_25)] opacity-50 group-hover:opacity-100 transition-all duration-300">
                <span className="font-['Barlow_Condensed'] font-semibold text-sm tracking-wider uppercase">{t.eventsSection.readMore}</span>
                <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1.5" />
              </div>

              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[oklch(0.38_0.18_22)] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
