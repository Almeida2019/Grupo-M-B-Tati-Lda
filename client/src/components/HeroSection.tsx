/*
 * DESIGN: Industrial Precision
 * Full-bleed hero with asymmetric text placement (left-heavy)
 * Ken Burns drift on port image, layered overlays, blueprint grid texture
 * Stats strip in-flow at the bottom (no overlap on mobile), count-up numbers
 * Diagonal clip at bottom
 */
import { useEffect, useState } from "react";
import { Link } from "wouter";
import { ChevronDown } from "lucide-react";
import CountUp from "@/components/CountUp";
import { STATS } from "@/data/site";
import { useLanguage } from "@/contexts/LanguageContext";
import { TRANSLATIONS } from "@/lib/i18n";

const HERO_BG = "https://private-us-east-1.manuscdn.com/sessionFile/WhH059VFfKYv4N6lbz6flm/sandbox/15V5z9oyZLSbcU7viXATBY-img-1_1771969417000_na1fn_aGVyb19iZw.jpg?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvV2hIMDU5VkZmS1l2NE42bGJ6NmZsbS9zYW5kYm94LzE1VjV6OW95WkxTYmNVN3ZpWEFUQlktaW1nLTFfMTc3MTk2OTQxNzAwMF9uYTFmbl9hR1Z5YjE5aVp3LmpwZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=krg1OK85NtTxIeJPcDHC8OMzegjxLD4ldhi3YGXaAWpbM4NLV1CMAm-7SjuMTQSOdIw1kBy5SWaeft-UsXUhYXWU59wtn7W~WM9I~CwKneErN0Hf5u6HBOeghmpndDw0SzwQLYy~1AoNRIKdFMjRCfxVGca-eSzGoc-BE5w1BwQ9ygN-QF7ElNKqTim4JBS1iUImE3RgKN9NC5AYPVUcSVjgWDkhPZcvqcGBu8X6TGyhv9ZSVpWQ2wCR8jtLdd9ofBvkp~xlQI5OV-QcOUkfy-ZhY065oMnzNXt2X7PX5dD43iDlupDVlXP~TwaCG5mu8FhifPmjeKmP3PJM8jMt-w__";

export default function HeroSection() {
  const [visible, setVisible] = useState(false);
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];
  const stats = STATS[lang];

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const scrollTo = (selector: string) => {
    document.querySelector(selector)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="inicio"
      className="relative flex flex-col overflow-hidden"
      style={{
        clipPath: "polygon(0 0, 100% 0, 100% 94%, 0 100%)",
        paddingBottom: "4rem",
        marginBottom: "-2rem",
      }}
    >
      {/* Background image with slow Ken Burns drift */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat animate-kenburns"
        style={{ backgroundImage: `url(${HERO_BG})` }}
      />

      {/* Layered overlays for depth */}
      <div className="absolute inset-0 bg-gradient-to-r from-[oklch(0.08_0.005_260)]/95 via-[oklch(0.10_0.005_260)]/80 to-[oklch(0.10_0.005_260)]/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.08_0.005_260)]/70 via-transparent to-[oklch(0.08_0.005_260)]/30" />
      <div className="absolute inset-0 texture-grid" />

      {/* Red vertical accent line */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-[oklch(0.38_0.18_22)]" />

      {/* Content */}
      <div className="container relative z-10 flex-1 flex items-center min-h-[70vh] py-20">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <div
            className={`flex items-center gap-3 mb-6 transition-all duration-700 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <span className="block w-8 h-0.5 bg-[oklch(0.58_0.21_25)]" />
            <span className="font-['Barlow'] font-semibold text-[oklch(0.72_0.12_60)] text-sm tracking-[0.3em] uppercase">
              {t.hero.eyebrow}
            </span>
          </div>

          {/* Main headline */}
          <h1
            className={`font-['Barlow_Condensed'] font-extrabold text-white leading-none mb-4 transition-all duration-700 delay-100 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
            style={{ fontSize: "clamp(3rem, 7vw, 6rem)" }}
          >
            {t.hero.titleLine1}
            <br />
            <span className="text-[oklch(0.58_0.21_25)]">{t.hero.titleLine2}</span>
          </h1>

          <h2
            className={`font-['Barlow_Condensed'] font-bold text-white/90 leading-tight mb-8 transition-all duration-700 delay-200 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
            style={{ fontSize: "clamp(1.8rem, 4vw, 3.5rem)" }}
          >
            {t.hero.subtitleHeading}
          </h2>

          {/* Subtext */}
          <p
            className={`font-['Source_Sans_3'] text-white/70 text-lg max-w-xl mb-10 leading-relaxed transition-all duration-700 delay-300 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            {t.hero.paragraph}
          </p>

          {/* CTAs */}
          <div
            className={`flex flex-wrap gap-4 transition-all duration-700 delay-400 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <button
              onClick={() => scrollTo("#servicos")}
              className="relative overflow-hidden bg-[oklch(0.38_0.18_22)] text-white font-['Barlow_Condensed'] font-bold text-sm tracking-[0.2em] uppercase px-8 py-4 transition-all duration-300 group shadow-lg shadow-[oklch(0.38_0.18_22)]/30 hover:shadow-xl hover:shadow-[oklch(0.38_0.18_22)]/40"
            >
              <span className="relative z-10">{t.hero.ctaServices}</span>
              <span className="absolute inset-0 bg-[oklch(0.48_0.20_22)] translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-300" />
            </button>
            <Link
              href="/contato"
              className="border border-white/40 hover:border-white text-white font-['Barlow_Condensed'] font-semibold text-sm tracking-[0.2em] uppercase px-8 py-4 transition-all duration-300 hover:bg-white/10 backdrop-blur-sm"
            >
              {t.hero.ctaContact}
            </Link>
          </div>
        </div>
      </div>

      {/* Stats strip — in-flow so it never overlaps the CTAs */}
      <div
        className={`relative z-10 transition-all duration-700 delay-500 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="container pb-16">
          <div className="grid grid-cols-2 md:grid-cols-4 border-t border-white/15">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className={`pt-6 pb-2 pr-4 ${i > 0 ? "md:pl-8 md:border-l md:border-white/10" : ""}`}
              >
                <CountUp
                  value={stat.number}
                  className="font-['Barlow_Condensed'] font-extrabold text-4xl text-[oklch(0.62_0.20_25)]"
                />
                <div className="font-['Source_Sans_3'] text-white/60 text-xs uppercase tracking-wider mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={() => scrollTo("#servicos")}
        className="absolute bottom-8 right-8 z-10 text-white/40 hover:text-white/80 transition-colors animate-bounce hidden md:block"
        aria-label="Scroll down"
      >
        <ChevronDown size={28} />
      </button>
    </section>
  );
}
