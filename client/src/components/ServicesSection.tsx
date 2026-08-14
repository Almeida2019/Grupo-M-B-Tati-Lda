/*
 * DESIGN: Industrial Precision
 * Home services overview — staggered card grid with red accent borders.
 * Each card links to its dedicated service page. Section number decoration.
 */
import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { SERVICES, type Service } from "@/data/site";
import { useLanguage } from "@/contexts/LanguageContext";
import { TRANSLATIONS } from "@/lib/i18n";

function ServiceCard({ service, index, learnMoreLabel }: { service: Service; index: number; learnMoreLabel: string }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const Icon = service.icon;

  return (
    <Link
      href={`/servicos/${service.slug}`}
      ref={ref}
      className={`group relative flex flex-col bg-white border border-[oklch(0.88_0.005_60)] hover:border-[oklch(0.38_0.18_22)] overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-[oklch(0.16_0.005_260)]/15 hover:-translate-y-1.5 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
      style={{ transitionDelay: `${index * 120}ms` }}
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={service.image}
          alt={service.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.16_0.005_260)]/80 to-transparent" />
        {service.tag && (
          <span className="absolute top-3 left-3 bg-[oklch(0.38_0.18_22)] text-white text-xs font-['Barlow_Condensed'] font-bold tracking-widest uppercase px-3 py-1">
            {service.tag}
          </span>
        )}
        <span className="absolute bottom-2 right-3 font-['Barlow_Condensed'] font-extrabold text-5xl text-white/20 leading-none">
          {service.number}
        </span>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 bg-[oklch(0.38_0.18_22)]/10 flex items-center justify-center">
            <Icon size={16} className="text-[oklch(0.38_0.18_22)]" />
          </div>
          <span className="font-['Barlow'] font-semibold text-[oklch(0.38_0.18_22)] text-xs tracking-wider uppercase">
            {service.subtitle}
          </span>
        </div>

        <h3 className="font-['Barlow_Condensed'] font-bold text-[oklch(0.16_0.005_260)] text-xl leading-tight mb-3">
          {service.title}
        </h3>

        <p className="font-['Source_Sans_3'] text-[oklch(0.5_0.01_260)] text-sm leading-relaxed mb-4 flex-1">
          {service.short}
        </p>

        <div className="flex items-center gap-2 text-[oklch(0.38_0.18_22)] opacity-50 group-hover:opacity-100 transition-all duration-300">
          <span className="font-['Barlow_Condensed'] font-semibold text-sm tracking-wider uppercase">{learnMoreLabel}</span>
          <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1.5" />
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[oklch(0.38_0.18_22)] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
    </Link>
  );
}

export default function ServicesSection() {
  const [titleVisible, setTitleVisible] = useState(false);
  const titleRef = useRef<HTMLDivElement>(null);
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];
  const services = SERVICES[lang];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setTitleVisible(true); },
      { threshold: 0.2 }
    );
    if (titleRef.current) observer.observe(titleRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="servicos" className="py-24 bg-[oklch(0.97_0.008_60)] relative overflow-hidden">
      <div className="section-number" style={{ fontSize: "clamp(4.5rem, 15vw, 12rem)", top: "-2rem", right: "-1rem" }}>
        {lang === "pt" ? "SERVIÇOS" : "SERVICES"}
      </div>

      <div className="container relative z-10">
        <div
          ref={titleRef}
          className={`mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6 transition-all duration-700 ${
            titleVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <SectionHeading
            eyebrow={t.servicesSection.eyebrow}
            title={t.servicesSection.title}
            lead={t.servicesSection.lead}
          />
          <Link
            href="/servicos"
            className="flex-shrink-0 self-start md:self-auto inline-flex items-center gap-2 border border-[oklch(0.38_0.18_22)] text-[oklch(0.38_0.18_22)] hover:bg-[oklch(0.38_0.18_22)] hover:text-white font-['Barlow_Condensed'] font-bold text-sm tracking-[0.15em] uppercase px-6 py-3 transition-colors group"
          >
            {t.servicesSection.viewAll}
            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <ServiceCard key={service.slug} service={service} index={index} learnMoreLabel={t.servicesSection.learnMore} />
          ))}
        </div>
      </div>
    </section>
  );
}
