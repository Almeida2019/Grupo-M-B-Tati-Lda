/*
 * DESIGN: Industrial Precision
 * Split layout: reasons left, industrial image right
 * Dark charcoal background with crimson accents
 */
import { useEffect, useRef, useState } from "react";
import { REASONS, IMAGES } from "@/data/site";
import { useLanguage } from "@/contexts/LanguageContext";
import { TRANSLATIONS } from "@/lib/i18n";

const REFINERY_BG = IMAGES.refinery;

export default function WhyUsSection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];
  const reasons = REASONS[lang];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="bg-[oklch(0.16_0.005_260)] relative overflow-hidden" style={{ clipPath: "polygon(0 4%, 100% 0, 100% 96%, 0 100%)", paddingTop: "6rem", paddingBottom: "6rem", marginTop: "-2rem", marginBottom: "-2rem" }}>
      <div className="absolute inset-0 texture-grid" />
      <div className="container relative z-10">
        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Reasons */}
          <div>
            <div className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
              <span className="block w-12 h-0.5 bg-[oklch(0.38_0.18_22)] mb-4" />
              <p className="font-['Barlow'] font-semibold text-[oklch(0.72_0.12_60)] text-sm tracking-[0.3em] uppercase mb-2">
                {t.whyUs.eyebrow}
              </p>
              <h2
                className="font-['Barlow_Condensed'] font-extrabold text-white leading-none mb-12"
                style={{ fontSize: "clamp(2.5rem, 4vw, 3.5rem)" }}
              >
                {t.whyUs.titleLine1}<br />
                <span className="text-[oklch(0.58_0.21_25)]">{t.whyUs.titleLine2}</span>
              </h2>
            </div>

            <div className="space-y-8">
              {reasons.map((reason, index) => {
                const Icon = reason.icon;
                return (
                  <div
                    key={reason.title}
                    className={`flex gap-5 group transition-all duration-700 ${
                      visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
                    }`}
                    style={{ transitionDelay: `${(index + 1) * 150}ms` }}
                  >
                    <div className="flex-shrink-0 w-12 h-12 bg-[oklch(0.38_0.18_22)]/20 border border-[oklch(0.58_0.21_25)]/40 flex items-center justify-center group-hover:bg-[oklch(0.38_0.18_22)] transition-colors duration-300">
                      <Icon size={20} className="text-[oklch(0.62_0.20_25)] group-hover:text-white transition-colors duration-300" />
                    </div>
                    <div>
                      <h3 className="font-['Barlow_Condensed'] font-bold text-white text-lg mb-2">
                        {reason.title}
                      </h3>
                      <p className="font-['Source_Sans_3'] text-white/60 text-sm leading-relaxed">
                        {reason.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Image */}
          <div
            className={`relative transition-all duration-1000 delay-300 ${
              visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
            }`}
          >
            <div className="relative">
              {/* Red border frame */}
              <div className="absolute -top-4 -right-4 w-full h-full border-2 border-[oklch(0.58_0.21_25)]/50" />
              <img
                src={REFINERY_BG}
                alt="Instalações industriais - Grupo M&B Tati"
                className="w-full h-96 object-cover relative z-10"
              />
              {/* Floating experience badge */}
              <div className="absolute -bottom-6 -left-4 md:-left-8 z-30 bg-[oklch(0.38_0.18_22)] text-white px-6 py-4 shadow-2xl">
                <div className="font-['Barlow_Condensed'] font-extrabold text-4xl leading-none">20+</div>
                <div className="font-['Barlow'] text-white/80 text-xs tracking-[0.2em] uppercase mt-1">{t.aboutSection.statExperience}</div>
              </div>
              {/* Overlay caption — right-aligned so the floating badge doesn't cover it */}
              <div className="absolute bottom-0 left-0 right-0 z-20 bg-gradient-to-t from-[oklch(0.08_0.005_260)] to-transparent p-6 text-right">
                <p className="font-['Barlow_Condensed'] font-bold text-white text-xl">
                  {t.whyUs.worldClassTitle}
                </p>
                <p className="font-['Source_Sans_3'] text-white/60 text-sm">
                  {t.whyUs.worldClassSubtitle}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
