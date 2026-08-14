/*
 * DESIGN: Industrial Precision
 * /servicos/:slug — single service page with feature list, hero image,
 * and links to the other services. Unknown slugs render NotFound.
 */
import { Link, useParams } from "wouter";
import { Check, ArrowRight, ArrowLeft } from "lucide-react";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import NotFound from "@/pages/NotFound";
import { SERVICES, IMAGES } from "@/data/site";
import { useLanguage } from "@/contexts/LanguageContext";
import { TRANSLATIONS } from "@/lib/i18n";

export default function ServiceDetail() {
  const { slug } = useParams();
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];
  const services = SERVICES[lang];
  const service = services.find((s) => s.slug === slug);

  if (!service) return <NotFound />;

  const Icon = service.icon;
  const others = services.filter((s) => s.slug !== service.slug);

  return (
    <>
      <PageHero
        eyebrow={service.subtitle}
        title={service.title}
        image={IMAGES.hero}
        crumbs={[
          { label: t.servicesPage.crumb, path: "/servicos" },
          { label: service.title },
        ]}
      />

      <section className="py-24 bg-white">
        <div className="container grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main content */}
          <div className="lg:col-span-2">
            <div className="relative mb-10">
              <img src={service.image} alt={service.title} className="w-full h-72 md:h-96 object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.16_0.005_260)]/40 to-transparent" />
            </div>

            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-[oklch(0.38_0.18_22)] flex items-center justify-center">
                <Icon size={20} className="text-white" />
              </div>
              <span className="font-['Barlow'] font-semibold text-[oklch(0.38_0.18_22)] text-sm tracking-[0.2em] uppercase">
                {service.subtitle}
              </span>
            </div>

            <h2 className="font-['Barlow_Condensed'] font-extrabold text-[oklch(0.16_0.005_260)] text-3xl md:text-4xl leading-tight mb-6">
              {service.title}
            </h2>
            <p className="font-['Source_Sans_3'] text-[oklch(0.4_0.01_260)] text-lg leading-relaxed mb-10">
              {service.description}
            </p>

            <h3 className="font-['Barlow_Condensed'] font-bold text-[oklch(0.16_0.005_260)] text-2xl mb-6">
              {t.serviceDetail.whatWeOffer}
            </h3>
            <ul className="grid sm:grid-cols-2 gap-4 mb-10">
              {service.features.map((f) => (
                <li key={f} className="flex items-start gap-3 bg-[oklch(0.97_0.008_60)] border border-[oklch(0.88_0.005_60)] p-4">
                  <Check size={18} className="text-[oklch(0.38_0.18_22)] flex-shrink-0 mt-0.5" />
                  <span className="font-['Source_Sans_3'] text-[oklch(0.4_0.01_260)] text-sm">{f}</span>
                </li>
              ))}
            </ul>

            <Link
              href="/servicos"
              className="inline-flex items-center gap-2 text-[oklch(0.38_0.18_22)] font-['Barlow_Condensed'] font-bold text-sm tracking-[0.15em] uppercase hover:gap-3 transition-all"
            >
              <ArrowLeft size={16} />
              {t.serviceDetail.allServices}
            </Link>
          </div>

          {/* Sidebar: other services */}
          <aside className="lg:col-span-1">
            <div className="bg-[oklch(0.16_0.005_260)] p-6 sticky top-24">
              <h3 className="font-['Barlow_Condensed'] font-bold text-white text-xl mb-5">{t.serviceDetail.otherServices}</h3>
              <div className="space-y-2">
                {others.map((o) => {
                  const OIcon = o.icon;
                  return (
                    <Link
                      key={o.slug}
                      href={`/servicos/${o.slug}`}
                      className="flex items-center gap-3 p-3 bg-white/5 hover:bg-[oklch(0.38_0.18_22)] border border-white/10 hover:border-[oklch(0.38_0.18_22)] transition-colors group"
                    >
                      <OIcon size={18} className="text-[oklch(0.62_0.20_25)] group-hover:text-white flex-shrink-0 transition-colors" />
                      <span className="font-['Source_Sans_3'] text-white/80 group-hover:text-white text-sm leading-tight transition-colors">{o.title}</span>
                      <ArrowRight size={14} className="ml-auto text-white/40 group-hover:text-white flex-shrink-0 transition-colors" />
                    </Link>
                  );
                })}
              </div>
              <Link
                href="/contato"
                className="mt-6 w-full bg-[oklch(0.38_0.18_22)] hover:bg-[oklch(0.48_0.20_22)] text-white font-['Barlow_Condensed'] font-bold text-sm tracking-[0.15em] uppercase px-6 py-3 flex items-center justify-center gap-2 transition-colors"
              >
                {t.serviceDetail.requestQuote}
                <ArrowRight size={16} />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand title={t.serviceDetail.ctaTitle} subtitle={t.serviceDetail.ctaSubtitle} />
    </>
  );
}
