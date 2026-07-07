/*
 * DESIGN: Industrial Precision
 * /parceiros — strategic partners grid, client logos, and the benefits of
 * partnering with the group. Missing imagery uses branded <Placeholder>.
 */
import { Link } from "wouter";
import { Handshake, Globe, ShieldCheck, ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import CtaBand from "@/components/CtaBand";
import { PARTNERS, CLIENTS, IMAGES } from "@/data/site";

const benefits = [
  { icon: Globe, title: "Alcance Global", text: "Acesso a fornecedores e tecnologias líderes em várias indústrias, em qualquer parte do mundo." },
  { icon: ShieldCheck, title: "Qualidade Garantida", text: "Parceiros homologados que cumprem os padrões internacionais da indústria de petróleo e gás." },
  { icon: Handshake, title: "Relações de Confiança", text: "Colaborações de longo prazo construídas sobre transparência e resultados comprovados." },
];

export default function Partners() {
  return (
    <>
      <PageHero
        eyebrow="Nossas Alianças"
        title="Parceiros &"
        highlight="Clientes"
        subtitle="Descubra as parcerias estratégicas que impulsionam o nosso sucesso e beneficiam diretamente os nossos clientes."
        image={IMAGES.luanda}
        crumbs={[{ label: "Parceiros" }]}
      />

      {/* Partners grid */}
      <section className="py-24 bg-white">
        <div className="container">
          <SectionHeading eyebrow="Alianças Estratégicas" title="Parceiros" highlight="Globais" align="center" className="mb-16" />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {PARTNERS.map((partner) => (
              <div
                key={partner.name}
                className="group bg-white border border-[oklch(0.88_0.005_60)] hover:border-[oklch(0.38_0.18_22)] p-6 flex flex-col items-center justify-center gap-3 h-40 transition-all duration-300 hover:shadow-lg"
              >
                <img
                  src={partner.url}
                  alt={partner.name}
                  className="max-w-full max-h-16 object-contain grayscale group-hover:grayscale-0 opacity-70 group-hover:opacity-100 transition-all duration-300"
                />
                <span className="font-['Source_Sans_3'] text-[oklch(0.5_0.01_260)] text-xs text-center leading-tight">{partner.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-[oklch(0.16_0.005_260)] relative overflow-hidden py-24">
        <div className="absolute inset-0 texture-grid" />
        <div className="container relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <SectionHeading eyebrow="Por Que Colaborar" title="O Valor de uma" highlight="Parceria" tone="dark" />
            <div className="space-y-8 mt-10">
              {benefits.map(({ icon: Icon, title, text }) => (
                <div key={title} className="flex gap-5 group">
                  <div className="flex-shrink-0 w-12 h-12 bg-[oklch(0.38_0.18_22)]/20 border border-[oklch(0.58_0.21_25)]/40 flex items-center justify-center group-hover:bg-[oklch(0.38_0.18_22)] transition-colors duration-300">
                    <Icon size={20} className="text-[oklch(0.62_0.20_25)] group-hover:text-white transition-colors duration-300" />
                  </div>
                  <div>
                    <h3 className="font-['Barlow_Condensed'] font-bold text-white text-lg mb-2">{title}</h3>
                    <p className="font-['Source_Sans_3'] text-white/60 text-sm leading-relaxed">{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <img
              src={IMAGES.refinery}
              alt="Rede global de parceiros do Grupo M&B Tati"
              className="w-full h-96 object-cover"
            />
            <div className="absolute -bottom-6 -left-4 md:-left-8 bg-[oklch(0.38_0.18_22)] text-white px-6 py-4 shadow-2xl">
              <div className="font-['Barlow_Condensed'] font-extrabold text-4xl leading-none">50+</div>
              <div className="font-['Barlow'] text-white/80 text-xs tracking-[0.2em] uppercase mt-1">Parceiros Globais</div>
            </div>
          </div>
        </div>
      </section>

      {/* Clients */}
      <section className="py-24 bg-[oklch(0.97_0.008_60)]">
        <div className="container">
          <SectionHeading
            eyebrow="Quem Confia em Nós"
            title="Clientes"
            highlight="Satisfeitos"
            lead="Dedicados à excelência no atendimento às necessidades dos nossos clientes."
            align="center"
            className="mb-16"
          />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {CLIENTS.map((client) => (
              <div
                key={client.name}
                className="group bg-white border border-[oklch(0.88_0.005_60)] hover:border-[oklch(0.38_0.18_22)] p-6 flex items-center justify-center h-24 transition-all duration-300 hover:shadow-lg"
              >
                <img
                  src={client.url}
                  alt={client.name}
                  className="max-w-full max-h-full object-contain grayscale group-hover:grayscale-0 opacity-70 group-hover:opacity-100 transition-all duration-300"
                />
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link
              href="/contato"
              className="inline-flex items-center gap-2 border border-[oklch(0.38_0.18_22)] text-[oklch(0.38_0.18_22)] hover:bg-[oklch(0.38_0.18_22)] hover:text-white font-['Barlow_Condensed'] font-bold text-sm tracking-[0.15em] uppercase px-6 py-3 transition-colors group"
            >
              Torne-se Nosso Parceiro
              <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1.5" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
