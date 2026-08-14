/*
 * DESIGN: Industrial Precision
 * Crimson scroll-progress bar pinned above the sticky nav,
 * floating WhatsApp button and back-to-top that appear after scrolling.
 */
import { useEffect, useState } from "react";
import { ArrowUp, MessageCircle } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { TRANSLATIONS } from "@/lib/i18n";

export default function FloatingActions() {
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    const handleScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
      setShowTop(window.scrollY > 600);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Scroll progress bar */}
      <div className="fixed top-0 left-0 right-0 h-[3px] z-[60] pointer-events-none">
        <div
          className="h-full bg-[oklch(0.58_0.21_25)] origin-left transition-transform duration-150 ease-out"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      {/* Floating buttons */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label={t.floatingActions.backToTop}
          className={`w-11 h-11 bg-[oklch(0.16_0.005_260)] border border-white/20 text-white/80 hover:text-white hover:border-[oklch(0.58_0.21_25)] flex items-center justify-center shadow-xl transition-all duration-300 ${
            showTop ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
          }`}
        >
          <ArrowUp size={18} />
        </button>
        <a
          href="https://wa.me/244944457285"
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.floatingActions.whatsapp}
          className="w-13 h-13 p-3.5 bg-[#25D366] hover:bg-[#1fb958] text-white rounded-full flex items-center justify-center shadow-xl shadow-[#25D366]/30 hover:scale-110 transition-all duration-300"
        >
          <MessageCircle size={24} />
        </a>
      </div>
    </>
  );
}
