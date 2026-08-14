/*
 * DESIGN: Industrial Precision
 * Dark footer with logo, route navigation, services and contact.
 * Red accent line at top; wouter Link navigation.
 */
import { Link } from "wouter";
import { MessageCircle, Facebook, Instagram, MapPin, Phone, Mail } from "lucide-react";
import { NAV_ITEMS, SERVICES, CONTACT, IMAGES } from "@/data/site";
import { useLanguage } from "@/contexts/LanguageContext";
import { TRANSLATIONS } from "@/lib/i18n";

export default function Footer() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];
  const navItems = NAV_ITEMS[lang];
  const services = SERVICES[lang];

  return (
    <footer className="bg-[oklch(0.10_0.005_260)] text-white">
      {/* Red top accent */}
      <div className="h-1 bg-[oklch(0.38_0.18_22)]" />

      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <img
              src={IMAGES.logo}
              alt="Grupo M&B Tati, Lda"
              className="h-14 w-auto object-contain mb-5"
            />
            <p className="font-['Source_Sans_3'] text-white/50 text-sm leading-relaxed mb-6">
              {t.footer.tagline}
            </p>
            <div className="flex gap-3">
              {[
                { label: "WhatsApp", href: CONTACT.whatsapp, Icon: MessageCircle },
                { label: "Facebook", href: "#", Icon: Facebook },
                { label: "Instagram", href: "#", Icon: Instagram },
              ].map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 border border-white/20 hover:border-[oklch(0.38_0.18_22)] hover:bg-[oklch(0.38_0.18_22)] flex items-center justify-center text-white/60 hover:text-white transition-all duration-300"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-['Barlow_Condensed'] font-bold text-white text-sm tracking-[0.2em] uppercase mb-5">
              {t.footer.navigation}
            </h4>
            <ul className="space-y-2">
              {navItems.map((link) => (
                <li key={link.path}>
                  <Link
                    href={link.path}
                    className="font-['Source_Sans_3'] text-white/50 hover:text-white text-sm hover:pl-2 block transition-all duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-['Barlow_Condensed'] font-bold text-white text-sm tracking-[0.2em] uppercase mb-5">
              {t.footer.services}
            </h4>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/servicos/${service.slug}`}
                    className="font-['Source_Sans_3'] text-white/50 hover:text-white text-sm flex items-start gap-2 group"
                  >
                    <span className="text-[oklch(0.58_0.21_25)] mt-1.5 flex-shrink-0">▸</span>
                    <span className="group-hover:pl-1 transition-all duration-200">{service.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-['Barlow_Condensed'] font-bold text-white text-sm tracking-[0.2em] uppercase mb-5">
              {t.footer.contact}
            </h4>
            <div className="space-y-3">
              <p className="font-['Source_Sans_3'] text-white/50 text-sm flex items-start gap-2">
                <MapPin size={14} className="text-[oklch(0.58_0.21_25)] mt-0.5 flex-shrink-0" />
                <span>{CONTACT.address}<br />{CONTACT.city}</span>
              </p>
              <div className="space-y-1">
                {CONTACT.phones.slice(0, 2).map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone.replace(/\s/g, "")}`}
                    className="font-['Source_Sans_3'] text-white/50 hover:text-white text-sm flex items-center gap-2 transition-colors"
                  >
                    <Phone size={14} className="text-[oklch(0.58_0.21_25)] flex-shrink-0" />
                    {phone}
                  </a>
                ))}
              </div>
              <div className="space-y-1">
                {CONTACT.emails.map((email) => (
                  <a
                    key={email}
                    href={`mailto:${email}`}
                    className="font-['Source_Sans_3'] text-white/50 hover:text-white text-sm flex items-center gap-2 transition-colors"
                  >
                    <Mail size={14} className="text-[oklch(0.58_0.21_25)] flex-shrink-0" />
                    {email}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container py-5 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="font-['Source_Sans_3'] text-white/30 text-xs">
            © {new Date().getFullYear()} Grupo M&B Tati, LDA. {t.footer.rights}
          </p>
          <p className="font-['Source_Sans_3'] text-white/30 text-xs">
            Luanda, Angola
          </p>
        </div>
      </div>
    </footer>
  );
}
