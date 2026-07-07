/*
 * DESIGN: Industrial Precision
 * About section with editorial layout, timeline milestones
 * Light background with charcoal text, red accents
 */
import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { CheckCircle2, ArrowRight } from "lucide-react";
import CountUp from "@/components/CountUp";

const milestones = [
  { year: "2005", event: "Fundação do Grupo M&B TATI, Lda em Luanda, Angola" },
  { year: "2010", event: "Expansão para serviços de Procurement e Oil & Gas" },
  { year: "2018", event: "Estabelecimento de rede global de parceiros estratégicos" },
  { year: "2023", event: "Parceria oficial com SAIW para certificação de soldadura em Angola" },
  { year: "2024", event: "Parceria com Tubefit Engineers para válvulas e conexões" },
];

const highlights = [
  "Especialistas em Petróleo e Gás",
  "Representação oficial da SAIW em Angola",
  "Rede global de parceiros estratégicos",
  "Clientes como TotalEnergies, Chevron e Sonangol",
  "Mais de 20 anos de experiência no mercado",
  "Soluções personalizadas para cada cliente",
];

export default function AboutSection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="quem-somos" className="py-24 bg-white relative overflow-hidden">
      {/* Background section number */}
      <div className="section-number" style={{ fontSize: "clamp(4rem, 13vw, 10rem)", top: "-1rem", left: "-1rem" }}>
        SOBRE
      </div>

      <div className="container relative z-10">
        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left: Timeline */}
          <div className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <span className="block w-12 h-0.5 bg-[oklch(0.38_0.18_22)] mb-4" />
            <p className="font-['Barlow'] font-semibold text-[oklch(0.38_0.18_22)] text-sm tracking-[0.3em] uppercase mb-2">
              Nossa História
            </p>
            <h2
              className="font-['Barlow_Condensed'] font-extrabold text-[oklch(0.16_0.005_260)] leading-none mb-8"
              style={{ fontSize: "clamp(2.5rem, 4vw, 3.5rem)" }}
            >
              Quem <span className="text-[oklch(0.38_0.18_22)]">Somos</span>
            </h2>

            <p className="font-['Source_Sans_3'] text-[oklch(0.4_0.01_260)] text-base leading-relaxed mb-6">
              Criado em 2005, o Grupo M&B TATI, Lda surgiu como uma empresa de serviços focada no setor de Petróleo e Gás, sem negligenciar outros setores de atividade, em linha com a visão e experiência dos seus fundadores.
            </p>
            <p className="font-['Source_Sans_3'] text-[oklch(0.4_0.01_260)] text-base leading-relaxed mb-10">
              Ao longo dos anos, alcançamos várias etapas significativas que fortaleceram ainda mais a nossa presença e capacidades no mercado angolano e além das fronteiras nacionais.
            </p>

            {/* Timeline */}
            <div className="relative pl-8 border-l-2 border-[oklch(0.88_0.005_60)] space-y-6">
              {milestones.map((milestone, index) => (
                <div
                  key={milestone.year}
                  className={`relative transition-all duration-500 ${
                    visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
                  }`}
                  style={{ transitionDelay: `${(index + 1) * 100}ms` }}
                >
                  {/* Dot */}
                  <div className="absolute -left-10 top-1 w-4 h-4 bg-[oklch(0.38_0.18_22)] border-2 border-white shadow-sm" />
                  <div className="font-['Barlow_Condensed'] font-bold text-[oklch(0.38_0.18_22)] text-sm tracking-wider mb-1">
                    {milestone.year}
                  </div>
                  <div className="font-['Source_Sans_3'] text-[oklch(0.4_0.01_260)] text-sm">
                    {milestone.event}
                  </div>
                </div>
              ))}
            </div>

            <Link
              href="/quem-somos"
              className="inline-flex items-center gap-2 mt-10 border border-[oklch(0.38_0.18_22)] text-[oklch(0.38_0.18_22)] hover:bg-[oklch(0.38_0.18_22)] hover:text-white font-['Barlow_Condensed'] font-bold text-sm tracking-[0.15em] uppercase px-6 py-3 transition-colors group"
            >
              Conheça a Nossa História
              <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1.5" />
            </Link>
          </div>

          {/* Right: Highlights */}
          <div
            className={`transition-all duration-700 delay-300 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="bg-[oklch(0.97_0.008_60)] border border-[oklch(0.88_0.005_60)] p-8 mb-8">
              <h3 className="font-['Barlow_Condensed'] font-bold text-[oklch(0.16_0.005_260)] text-2xl mb-6">
                Por Que Nos Destacamos
              </h3>
              <div className="space-y-4">
                {highlights.map((highlight, index) => (
                  <div
                    key={highlight}
                    className={`flex items-start gap-3 transition-all duration-500 ${
                      visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4"
                    }`}
                    style={{ transitionDelay: `${(index + 1) * 80}ms` }}
                  >
                    <CheckCircle2 size={18} className="text-[oklch(0.38_0.18_22)] flex-shrink-0 mt-0.5" />
                    <span className="font-['Source_Sans_3'] text-[oklch(0.4_0.01_260)] text-sm">
                      {highlight}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { number: "2005", label: "Ano de Fundação" },
                { number: "20+", label: "Anos de Experiência" },
                { number: "50+", label: "Parceiros Globais" },
                { number: "100+", label: "Projetos Realizados" },
              ].map((stat) => (
                <div key={stat.label} className="bg-[oklch(0.16_0.005_260)] p-5 border-l-2 border-[oklch(0.38_0.18_22)] hover:bg-[oklch(0.20_0.005_260)] transition-colors duration-300">
                  <CountUp
                    value={stat.number}
                    className="font-['Barlow_Condensed'] font-extrabold text-[oklch(0.62_0.20_25)] text-3xl"
                  />
                  <div className="font-['Source_Sans_3'] text-white/60 text-xs uppercase tracking-wider mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
