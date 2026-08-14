/*
 * DESIGN: Industrial Precision
 * Partners in horizontal scroll marquee strip
 * Clients in clean grid, dark background with light logos
 */
import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { PARTNERS as partners, CLIENTS as clients } from "@/data/site";
import { useLanguage } from "@/contexts/LanguageContext";
import { TRANSLATIONS } from "@/lib/i18n";

export default function PartnersSection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  // Duplicate for seamless marquee
  const doubledPartners = [...partners, ...partners, ...partners];

  return (
    <section id="parceiros" className="bg-[oklch(0.97_0.008_60)] py-24 overflow-hidden">
      <div className="container" ref={ref}>
        {/* Section header */}
        <div className={`mb-16 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="block w-12 h-0.5 bg-[oklch(0.38_0.18_22)] mb-4" />
          <p className="font-['Barlow'] font-semibold text-[oklch(0.38_0.18_22)] text-sm tracking-[0.3em] uppercase mb-2">
            {t.partnersSection.eyebrow}
          </p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <h2
              className="font-['Barlow_Condensed'] font-extrabold text-[oklch(0.16_0.005_260)] leading-none"
              style={{ fontSize: "clamp(2.5rem, 4vw, 3.5rem)" }}
            >
              {t.partnersSection.title}
            </h2>
            <p className="font-['Source_Sans_3'] text-[oklch(0.5_0.01_260)] max-w-md text-base leading-relaxed">
              {t.partnersSection.lead}
            </p>
          </div>
        </div>
      </div>

      {/* Partners marquee - full width */}
      <div className="relative overflow-hidden bg-white border-y border-[oklch(0.88_0.005_60)] py-10 mb-16 marquee-mask">
        <div className="flex gap-16 marquee-track" style={{ width: "max-content" }}>
          {doubledPartners.map((partner, i) => (
            <div
              key={`${partner.name}-${i}`}
              className="flex-shrink-0 w-40 h-24 flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-300 opacity-60 hover:opacity-100 hover:scale-105"
            >
              <img
                src={partner.url}
                alt={partner.name}
                className="max-w-full max-h-full object-contain"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Clients section */}
      <div className="container">
        <div className={`mb-12 transition-all duration-700 delay-200 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="block w-12 h-0.5 bg-[oklch(0.38_0.18_22)] mb-4" />
          <p className="font-['Barlow'] font-semibold text-[oklch(0.38_0.18_22)] text-sm tracking-[0.3em] uppercase mb-2">
            {t.partnersSection.clientsEyebrow}
          </p>
          <h2
            className="font-['Barlow_Condensed'] font-extrabold text-[oklch(0.16_0.005_260)] leading-none mb-2"
            style={{ fontSize: "clamp(2rem, 3vw, 2.8rem)" }}
          >
            {t.partnersSection.clientsTitle}
          </h2>
          <p className="font-['Source_Sans_3'] text-[oklch(0.5_0.01_260)] text-base">
            {t.partnersSection.clientsLead}
          </p>
        </div>

        {/* Clients grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {clients.map((client, index) => (
            <div
              key={client.name}
              className={`bg-white border border-[oklch(0.88_0.005_60)] hover:border-[oklch(0.38_0.18_22)] p-6 flex items-center justify-center h-24 transition-all duration-300 hover:shadow-lg group ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
              style={{ transitionDelay: `${(index + 1) * 80}ms` }}
            >
              <img
                src={client.url}
                alt={client.name}
                className="max-w-full max-h-full object-contain grayscale group-hover:grayscale-0 transition-all duration-300 opacity-70 group-hover:opacity-100"
              />
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/parceiros"
            className="inline-flex items-center gap-2 border border-[oklch(0.38_0.18_22)] text-[oklch(0.38_0.18_22)] hover:bg-[oklch(0.38_0.18_22)] hover:text-white font-['Barlow_Condensed'] font-bold text-sm tracking-[0.15em] uppercase px-6 py-3 transition-colors group"
          >
            {t.partnersSection.viewAll}
            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
