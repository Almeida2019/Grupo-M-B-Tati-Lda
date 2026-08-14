/*
 * DESIGN: Industrial Precision
 * /eventos — news & announcements listing. Article thumbnails use the
 * branded <Placeholder> since dedicated photography is not available.
 */
import { Link } from "wouter";
import { Calendar, ArrowRight, Megaphone, Newspaper } from "lucide-react";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import Placeholder from "@/components/Placeholder";
import CtaBand from "@/components/CtaBand";
import { EVENTS, IMAGES } from "@/data/site";
import { useLanguage } from "@/contexts/LanguageContext";
import { TRANSLATIONS } from "@/lib/i18n";

export default function Events() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];
  const events = EVENTS[lang];

  return (
    <>
      <PageHero
        eyebrow={t.eventsPage.eyebrow}
        title={t.eventsPage.title}
        highlight={t.eventsPage.highlight}
        subtitle={t.eventsPage.subtitle}
        image={IMAGES.refinery}
        crumbs={[{ label: t.eventsPage.crumb }]}
      />

      <section className="py-24 bg-white">
        <div className="container">
          <SectionHeading eyebrow={t.eventsPage.sectionEyebrow} title={t.eventsPage.sectionTitle} highlight={t.eventsPage.sectionHighlight} className="mb-16" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {events.map((item) => (
              <Link
                key={item.slug}
                href={`/eventos/${item.slug}`}
                className="group flex flex-col bg-white border border-[oklch(0.88_0.005_60)] hover:border-[oklch(0.38_0.18_22)] overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-1.5"
              >
                <div className="relative h-52">
                  <Placeholder label={item.category} icon={Newspaper} className="h-full" />
                  <span className="absolute top-3 left-3 z-10 bg-[oklch(0.38_0.18_22)] text-white text-xs font-['Barlow_Condensed'] font-bold tracking-widest uppercase px-3 py-1">
                    {item.tag}
                  </span>
                </div>
                <div className="p-8 flex flex-col flex-1">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="flex items-center gap-1.5 font-['Barlow'] font-semibold text-[oklch(0.38_0.18_22)] text-xs tracking-wider uppercase">
                      <Megaphone size={13} />
                      {item.category}
                    </span>
                    <span className="flex items-center gap-1.5 font-['Source_Sans_3'] text-[oklch(0.5_0.01_260)] text-xs">
                      <Calendar size={12} />
                      {item.date}
                    </span>
                  </div>
                  <h3 className="font-['Barlow_Condensed'] font-bold text-[oklch(0.16_0.005_260)] text-xl leading-tight mb-3">
                    {item.title}
                  </h3>
                  <p className="font-['Source_Sans_3'] text-[oklch(0.5_0.01_260)] text-sm leading-relaxed mb-5 flex-1">
                    {item.description}
                  </p>
                  <div className="flex items-center gap-2 text-[oklch(0.38_0.18_22)] opacity-50 group-hover:opacity-100 transition-all duration-300">
                    <span className="font-['Barlow_Condensed'] font-semibold text-sm tracking-wider uppercase">{t.eventsSection.readMore}</span>
                    <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1.5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
