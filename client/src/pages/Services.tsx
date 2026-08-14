/*
 * DESIGN: Industrial Precision
 * /servicos — full services listing. Alternating editorial rows, each
 * linking to a dedicated service detail page.
 */
import { Link } from "wouter";
import { ArrowRight, Check } from "lucide-react";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import CtaBand from "@/components/CtaBand";
import { SERVICES, IMAGES } from "@/data/site";
import { useLanguage } from "@/contexts/LanguageContext";
import { TRANSLATIONS } from "@/lib/i18n";

export default function Services() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];
  const services = SERVICES[lang];

  return (
    <>
      <PageHero
        eyebrow={t.servicesPage.eyebrow}
        title={t.servicesPage.title}
        highlight={t.servicesPage.highlight}
        subtitle={t.servicesPage.subtitle}
        image={IMAGES.hero}
        crumbs={[{ label: t.servicesPage.crumb }]}
      />

      <section className="py-24 bg-white">
        <div className="container">
          <SectionHeading
            eyebrow={t.servicesPage.sectionEyebrow}
            title={t.servicesPage.sectionTitle}
            highlight={t.servicesPage.sectionHighlight}
            lead={t.servicesPage.lead}
            className="mb-20"
          />

          <div className="space-y-20">
            {services.map((service, index) => {
              const Icon = service.icon;
              const reversed = index % 2 === 1;
              return (
                <div key={service.slug} className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                  {/* Image */}
                  <div className={`relative ${reversed ? "lg:order-2" : ""}`}>
                    <div className={`absolute -top-4 w-full h-full border-2 border-[oklch(0.58_0.21_25)]/40 ${reversed ? "-left-4" : "-right-4"}`} />
                    <img
                      src={service.image}
                      alt={service.title}
                      className="relative z-10 w-full h-72 md:h-80 object-cover"
                    />
                    <span className="absolute z-20 top-4 left-4 font-['Barlow_Condensed'] font-extrabold text-6xl text-white/80 leading-none drop-shadow-lg">
                      {service.number}
                    </span>
                  </div>

                  {/* Content */}
                  <div className={reversed ? "lg:order-1" : ""}>
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-8 h-8 bg-[oklch(0.38_0.18_22)]/10 flex items-center justify-center">
                        <Icon size={16} className="text-[oklch(0.38_0.18_22)]" />
                      </div>
                      <span className="font-['Barlow'] font-semibold text-[oklch(0.38_0.18_22)] text-xs tracking-wider uppercase">
                        {service.subtitle}
                      </span>
                    </div>
                    <h3 className="font-['Barlow_Condensed'] font-extrabold text-[oklch(0.16_0.005_260)] text-2xl md:text-3xl leading-tight mb-4">
                      {service.title}
                    </h3>
                    <p className="font-['Source_Sans_3'] text-[oklch(0.4_0.01_260)] text-base leading-relaxed mb-6">
                      {service.description}
                    </p>
                    <ul className="grid sm:grid-cols-2 gap-3 mb-8">
                      {service.features.map((f) => (
                        <li key={f} className="flex items-start gap-2">
                          <Check size={16} className="text-[oklch(0.38_0.18_22)] flex-shrink-0 mt-0.5" />
                          <span className="font-['Source_Sans_3'] text-[oklch(0.4_0.01_260)] text-sm">{f}</span>
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={`/servicos/${service.slug}`}
                      className="inline-flex items-center gap-2 bg-[oklch(0.38_0.18_22)] hover:bg-[oklch(0.48_0.20_22)] text-white font-['Barlow_Condensed'] font-bold text-sm tracking-[0.15em] uppercase px-6 py-3 transition-colors group"
                    >
                      {t.servicesPage.viewDetails}
                      <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
