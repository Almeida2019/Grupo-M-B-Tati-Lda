/*
 * DESIGN: Industrial Precision
 * /quem-somos — company story, mission & vision, values, full timeline,
 * why-us reasons, and stats. Built from shared data + primitives.
 */
import { CheckCircle2, Target, Eye } from "lucide-react";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import CtaBand from "@/components/CtaBand";
import CountUp from "@/components/CountUp";
import { MILESTONES, VALUES, REASONS, HIGHLIGHTS, STATS, IMAGES } from "@/data/site";

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="Desde 2005 — Luanda, Angola"
        title="Quem"
        highlight="Somos"
        subtitle="Uma empresa angolana de serviços focada em Petróleo e Gás, construída sobre parcerias estratégicas e mais de duas décadas de experiência."
        image={IMAGES.refinery}
        crumbs={[{ label: "Quem Somos" }]}
      />

      {/* Intro + highlights */}
      <section className="py-24 bg-white">
        <div className="container grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <SectionHeading eyebrow="A Nossa Empresa" title="Colaborações" highlight="Estratégicas" />
            <p className="font-['Source_Sans_3'] text-[oklch(0.4_0.01_260)] text-base leading-relaxed mt-6 mb-6">
              Criado em 2005, o Grupo M&B TATI, Lda surgiu como uma empresa de serviços focada no setor de Petróleo e Gás, sem negligenciar outros setores de atividade, em linha com a visão e experiência dos seus fundadores.
            </p>
            <p className="font-['Source_Sans_3'] text-[oklch(0.4_0.01_260)] text-base leading-relaxed">
              Ao longo dos anos, alcançámos várias etapas significativas que fortaleceram ainda mais a nossa presença e capacidades no mercado angolano e além das fronteiras nacionais. Hoje, servimos operadores e empreiteiras de referência com uma rede global de parceiros.
            </p>
          </div>
          <div className="bg-[oklch(0.97_0.008_60)] border border-[oklch(0.88_0.005_60)] p-8">
            <h3 className="font-['Barlow_Condensed'] font-bold text-[oklch(0.16_0.005_260)] text-2xl mb-6">
              Por Que Nos Destacamos
            </h3>
            <div className="space-y-4">
              {HIGHLIGHTS.map((highlight) => (
                <div key={highlight} className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-[oklch(0.38_0.18_22)] flex-shrink-0 mt-0.5" />
                  <span className="font-['Source_Sans_3'] text-[oklch(0.4_0.01_260)] text-sm">{highlight}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-[oklch(0.16_0.005_260)] relative overflow-hidden py-24">
        <div className="absolute inset-0 texture-grid" />
        <div className="container relative z-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              icon: Target,
              label: "Missão",
              text: "Fornecer soluções industriais de excelência para o setor de Petróleo e Gás, ligando os nossos clientes a uma rede global de parceiros e a serviços especializados que impulsionam o seu sucesso.",
            },
            {
              icon: Eye,
              label: "Visão",
              text: "Ser o parceiro de referência em Angola para procurement, certificação e serviços técnicos, reconhecidos pela nossa integridade, rigor e capacidade de entrega.",
            },
          ].map(({ icon: Icon, label, text }) => (
            <div key={label} className="bg-[oklch(0.22_0.005_260)] border border-white/10 p-8 hover:border-[oklch(0.38_0.18_22)]/50 transition-colors duration-300">
              <div className="w-12 h-12 bg-[oklch(0.38_0.18_22)] flex items-center justify-center mb-5">
                <Icon size={22} className="text-white" />
              </div>
              <h3 className="font-['Barlow_Condensed'] font-bold text-white text-2xl mb-3">{label}</h3>
              <p className="font-['Source_Sans_3'] text-white/60 text-sm leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-white">
        <div className="container">
          <SectionHeading
            eyebrow="O Que Nos Move"
            title="Os Nossos"
            highlight="Valores"
            align="center"
            className="mb-16"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map(({ icon: Icon, title, description }) => (
              <div key={title} className="group border border-[oklch(0.88_0.005_60)] hover:border-[oklch(0.38_0.18_22)] p-8 transition-all duration-300 hover:shadow-xl hover:-translate-y-1.5">
                <div className="w-12 h-12 bg-[oklch(0.38_0.18_22)]/10 group-hover:bg-[oklch(0.38_0.18_22)] flex items-center justify-center mb-5 transition-colors duration-300">
                  <Icon size={22} className="text-[oklch(0.38_0.18_22)] group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-['Barlow_Condensed'] font-bold text-[oklch(0.16_0.005_260)] text-xl mb-3">{title}</h3>
                <p className="font-['Source_Sans_3'] text-[oklch(0.5_0.01_260)] text-sm leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-[oklch(0.97_0.008_60)]">
        <div className="container">
          <SectionHeading eyebrow="Nossa História" title="Marcos" highlight="Importantes" align="center" className="mb-16" />
          <div className="max-w-3xl mx-auto relative pl-8 border-l-2 border-[oklch(0.88_0.005_60)] space-y-8">
            {MILESTONES.map((m) => (
              <div key={m.year} className="relative">
                <div className="absolute -left-10 top-1 w-4 h-4 bg-[oklch(0.38_0.18_22)] border-2 border-white shadow-sm" />
                <div className="font-['Barlow_Condensed'] font-bold text-[oklch(0.38_0.18_22)] text-lg tracking-wider mb-1">{m.year}</div>
                <div className="font-['Source_Sans_3'] text-[oklch(0.4_0.01_260)] text-base">{m.event}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reasons */}
      <section className="py-24 bg-white">
        <div className="container">
          <SectionHeading eyebrow="Por Que Nos Escolher" title="A Vantagem" highlight="M&B Tati" className="mb-16" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {REASONS.map(({ icon: Icon, title, description }) => (
              <div key={title} className="flex gap-5 group">
                <div className="flex-shrink-0 w-12 h-12 bg-[oklch(0.38_0.18_22)]/10 border border-[oklch(0.38_0.18_22)]/20 flex items-center justify-center group-hover:bg-[oklch(0.38_0.18_22)] transition-colors duration-300">
                  <Icon size={20} className="text-[oklch(0.38_0.18_22)] group-hover:text-white transition-colors duration-300" />
                </div>
                <div>
                  <h3 className="font-['Barlow_Condensed'] font-bold text-[oklch(0.16_0.005_260)] text-lg mb-2">{title}</h3>
                  <p className="font-['Source_Sans_3'] text-[oklch(0.5_0.01_260)] text-sm leading-relaxed">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-[oklch(0.16_0.005_260)] py-16">
        <div className="container grid grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center border-l-2 border-[oklch(0.38_0.18_22)] pl-4">
              <CountUp value={stat.number} className="font-['Barlow_Condensed'] font-extrabold text-[oklch(0.62_0.20_25)] text-4xl md:text-5xl" />
              <div className="font-['Source_Sans_3'] text-white/60 text-xs uppercase tracking-wider mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
