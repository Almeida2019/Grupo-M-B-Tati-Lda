/*
 * DESIGN: Industrial Precision
 * Sticky, route-aware navbar. Uses wouter Link navigation and highlights
 * the active page. Blur backdrop + slight shrink on scroll.
 */
import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Phone, Mail } from "lucide-react";
import { NAV_ITEMS, CONTACT, IMAGES } from "@/data/site";
import { useLanguage } from "@/contexts/LanguageContext";
import { TRANSLATIONS } from "@/lib/i18n";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [location] = useLocation();
  const { lang, toggleLang } = useLanguage();
  const t = TRANSLATIONS[lang];
  const navItems = NAV_ITEMS[lang];
  const primaryNav = navItems.filter((i) => i.path !== "/contato");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  const isActive = (path: string) =>
    path === "/" ? location === "/" : location.startsWith(path);

  return (
    <>
      {/* Top bar */}
      <div className="bg-[oklch(0.12_0.005_260)] text-white text-sm py-2 hidden md:block border-b border-white/5">
        <div className="container flex justify-between items-center">
          <span className="font-['Source_Sans_3'] text-white/70 flex items-center gap-2">
            <Phone size={12} className="text-[oklch(0.72_0.12_60)]" />
            {t.navbar.freeConsult} <span className="text-white font-medium">{CONTACT.freeConsult}</span>
          </span>
          <div className="flex items-center gap-5">
            <a
              href={`mailto:${CONTACT.emails[0]}`}
              className="flex items-center gap-2 text-white/70 hover:text-[oklch(0.72_0.12_60)] font-['Source_Sans_3'] text-xs tracking-wider transition-colors"
            >
              <Mail size={12} />
              {CONTACT.emails[0]}
            </a>
            <button
              onClick={toggleLang}
              className="flex items-center gap-1 font-['Barlow_Condensed'] font-semibold text-xs tracking-widest uppercase text-white/70 hover:text-white transition-colors"
              aria-label="Switch language"
            >
              <span className={lang === "pt" ? "text-white" : ""}>PT</span>
              <span className="text-white/30">/</span>
              <span className={lang === "en" ? "text-white" : ""}>EN</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <nav
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[oklch(0.14_0.005_260)]/90 backdrop-blur-lg shadow-2xl border-b border-white/10"
            : "bg-[oklch(0.16_0.005_260)]"
        }`}
      >
        <div className={`container flex items-center justify-between transition-all duration-300 ${scrolled ? "h-14" : "h-16"}`}>
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <img
              src={IMAGES.logo}
              alt="Grupo M&B Tati, Lda"
              className="h-10 w-auto object-contain"
            />
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {primaryNav.map((item) => {
              const active = isActive(item.path);
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`relative px-4 py-2 font-['Barlow_Condensed'] font-semibold text-sm tracking-widest uppercase transition-colors group ${
                    active ? "text-white" : "text-white/70 hover:text-white"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute bottom-0 left-4 right-4 h-0.5 bg-[oklch(0.58_0.21_25)] transition-transform duration-300 origin-left ${
                      active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
            <Link
              href="/contato"
              className="ml-4 bg-[oklch(0.38_0.18_22)] hover:bg-[oklch(0.48_0.20_22)] text-white font-['Barlow_Condensed'] font-bold text-sm tracking-[0.15em] uppercase px-6 py-2.5 transition-colors duration-300 shadow-lg shadow-[oklch(0.38_0.18_22)]/25"
            >
              {t.navbar.contact}
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-white p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={t.navbar.toggleMenu}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden bg-[oklch(0.12_0.005_260)] border-t border-white/10">
            <div className="container py-4 flex flex-col gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`px-4 py-3 font-['Barlow_Condensed'] font-semibold text-sm tracking-widest uppercase transition-colors border-l-2 ${
                    isActive(item.path)
                      ? "text-white border-[oklch(0.58_0.21_25)] bg-white/5"
                      : "text-white/80 hover:text-white hover:bg-white/5 border-transparent hover:border-[oklch(0.38_0.18_22)]"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <div className="mt-3 pt-3 border-t border-white/10">
                <a href={`tel:${CONTACT.phones[0].replace(/\s/g, "")}`} className="flex items-center gap-2 text-white/70 text-sm px-4 py-2">
                  <Phone size={14} />
                  {CONTACT.phones[0]}
                </a>
                <a href={`mailto:${CONTACT.emails[0]}`} className="flex items-center gap-2 text-white/70 text-sm px-4 py-2">
                  <Mail size={14} />
                  {CONTACT.emails[0]}
                </a>
                <button
                  onClick={toggleLang}
                  className="flex items-center gap-1.5 font-['Barlow_Condensed'] font-semibold text-sm tracking-widest uppercase text-white/70 hover:text-white transition-colors px-4 py-2"
                  aria-label="Switch language"
                >
                  <span className={lang === "pt" ? "text-white" : ""}>PT</span>
                  <span className="text-white/30">/</span>
                  <span className={lang === "en" ? "text-white" : ""}>EN</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
