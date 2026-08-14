/*
 * DESIGN: Industrial Precision
 * /eventos/:slug — single announcement with body copy and related news.
 * Unknown slugs render NotFound.
 */
import { Link, useParams } from "wouter";
import { Calendar, Megaphone, ArrowLeft, ArrowRight, Newspaper } from "lucide-react";
import PageHero from "@/components/PageHero";
import Placeholder from "@/components/Placeholder";
import CtaBand from "@/components/CtaBand";
import NotFound from "@/pages/NotFound";
import { EVENTS, IMAGES } from "@/data/site";
import { useLanguage } from "@/contexts/LanguageContext";
import { TRANSLATIONS } from "@/lib/i18n";

export default function EventDetail() {
  const { slug } = useParams();
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];
  const events = EVENTS[lang];
  const item = events.find((e) => e.slug === slug);

  if (!item) return <NotFound />;

  const others = events.filter((e) => e.slug !== item.slug);

  return (
    <>
      <PageHero
        eyebrow={item.category}
        title={item.title}
        image={IMAGES.luanda}
        crumbs={[
          { label: t.eventsPage.crumb, path: "/eventos" },
          { label: item.title },
        ]}
      />

      <section className="py-24 bg-white">
        <div className="container max-w-3xl">
          <div className="flex items-center gap-4 mb-8 pb-8 border-b border-[oklch(0.88_0.005_60)]">
            <span className="flex items-center gap-1.5 font-['Barlow'] font-semibold text-[oklch(0.38_0.18_22)] text-sm tracking-wider uppercase">
              <Megaphone size={15} />
              {item.category}
            </span>
            <span className="flex items-center gap-1.5 font-['Source_Sans_3'] text-[oklch(0.5_0.01_260)] text-sm">
              <Calendar size={14} />
              {item.date}
            </span>
            <span className="ml-auto bg-[oklch(0.38_0.18_22)] text-white text-xs font-['Barlow_Condensed'] font-bold tracking-widest uppercase px-3 py-1">
              {item.tag}
            </span>
          </div>

          <Placeholder label={item.category} icon={Newspaper} className="h-72 md:h-80 mb-10" />

          <div className="space-y-6">
            {item.body.map((para, i) => (
              <p key={i} className="font-['Source_Sans_3'] text-[oklch(0.4_0.01_260)] text-lg leading-relaxed">
                {para}
              </p>
            ))}
          </div>

          <Link
            href="/eventos"
            className="inline-flex items-center gap-2 mt-12 text-[oklch(0.38_0.18_22)] font-['Barlow_Condensed'] font-bold text-sm tracking-[0.15em] uppercase hover:gap-3 transition-all"
          >
            <ArrowLeft size={16} />
            {t.eventDetail.allEvents}
          </Link>
        </div>
      </section>

      {/* Related */}
      {others.length > 0 && (
        <section className="py-20 bg-[oklch(0.97_0.008_60)]">
          <div className="container">
            <h2 className="font-['Barlow_Condensed'] font-extrabold text-[oklch(0.16_0.005_260)] text-2xl md:text-3xl mb-8">
              {t.eventDetail.otherNews}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {others.map((o) => (
                <Link
                  key={o.slug}
                  href={`/eventos/${o.slug}`}
                  className="group bg-white border border-[oklch(0.88_0.005_60)] hover:border-[oklch(0.38_0.18_22)] p-6 transition-all duration-300 hover:shadow-lg flex flex-col"
                >
                  <span className="font-['Barlow'] font-semibold text-[oklch(0.38_0.18_22)] text-xs tracking-wider uppercase mb-2">{o.category} · {o.date}</span>
                  <h3 className="font-['Barlow_Condensed'] font-bold text-[oklch(0.16_0.005_260)] text-lg leading-tight mb-3">{o.title}</h3>
                  <p className="font-['Source_Sans_3'] text-[oklch(0.5_0.01_260)] text-sm leading-relaxed mb-4 flex-1">{o.description}</p>
                  <span className="flex items-center gap-2 text-[oklch(0.38_0.18_22)] font-['Barlow_Condensed'] font-semibold text-sm tracking-wider uppercase">
                    {t.eventsSection.readMore}
                    <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand />
    </>
  );
}
