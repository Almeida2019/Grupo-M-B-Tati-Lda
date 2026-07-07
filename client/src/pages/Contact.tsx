/*
 * DESIGN: Industrial Precision
 * /contato — contact info, message form, and a map placeholder.
 * Form is client-side only (shows a success state on submit).
 */
import { useState } from "react";
import { Phone, Mail, MapPin, Send, MessageCircle, Clock, MapPinned } from "lucide-react";
import PageHero from "@/components/PageHero";
import Placeholder from "@/components/Placeholder";
import { CONTACT, IMAGES } from "@/data/site";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: "", email: "", phone: "", message: "" });
    setTimeout(() => setSubmitted(false), 5000);
  };

  const inputClass =
    "w-full bg-white border border-[oklch(0.88_0.005_60)] focus:border-[oklch(0.38_0.18_22)] focus:ring-1 focus:ring-[oklch(0.38_0.18_22)]/40 text-[oklch(0.16_0.005_260)] placeholder:text-[oklch(0.6_0.01_260)] px-4 py-3 font-['Source_Sans_3'] text-sm outline-none transition-colors";

  return (
    <>
      <PageHero
        eyebrow="Fale Connosco"
        title="Entre em"
        highlight="Contacto"
        subtitle="Estamos à disposição para ajudá-lo(a) com conhecimento especializado em qualquer dúvida que possa ter."
        image={IMAGES.luanda}
        crumbs={[{ label: "Contate-nos" }]}
      />

      {/* Quick contact cards */}
      <section className="py-16 bg-white">
        <div className="container grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: Phone, label: "Telefone", lines: CONTACT.phones, hrefBase: "tel:" },
            { icon: Mail, label: "Email", lines: CONTACT.emails, hrefBase: "mailto:" },
            { icon: MapPin, label: "Endereço", lines: [CONTACT.address, CONTACT.city] },
          ].map(({ icon: Icon, label, lines, hrefBase }) => (
            <div key={label} className="border border-[oklch(0.88_0.005_60)] p-8 hover:border-[oklch(0.38_0.18_22)] hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 bg-[oklch(0.38_0.18_22)] flex items-center justify-center mb-5">
                <Icon size={20} className="text-white" />
              </div>
              <h3 className="font-['Barlow_Condensed'] font-bold text-[oklch(0.16_0.005_260)] text-lg mb-3">{label}</h3>
              <div className="space-y-1">
                {lines.map((line) =>
                  hrefBase ? (
                    <a
                      key={line}
                      href={`${hrefBase}${line.replace(/\s/g, "")}`}
                      className="font-['Source_Sans_3'] text-[oklch(0.4_0.01_260)] hover:text-[oklch(0.38_0.18_22)] text-sm block transition-colors"
                    >
                      {line}
                    </a>
                  ) : (
                    <p key={line} className="font-['Source_Sans_3'] text-[oklch(0.4_0.01_260)] text-sm">{line}</p>
                  )
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Form + info */}
      <section className="pb-24 bg-white">
        <div className="container grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Form */}
          <div className="bg-[oklch(0.97_0.008_60)] border border-[oklch(0.88_0.005_60)] p-8">
            <h2 className="font-['Barlow_Condensed'] font-extrabold text-[oklch(0.16_0.005_260)] text-2xl md:text-3xl mb-2">
              Envie uma Mensagem
            </h2>
            <p className="font-['Source_Sans_3'] text-[oklch(0.5_0.01_260)] text-sm mb-8">
              Preencha o formulário e um dos nossos especialistas entrará em contacto.
            </p>

            {submitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-[oklch(0.38_0.18_22)] flex items-center justify-center mx-auto mb-4">
                  <Send size={24} className="text-white" />
                </div>
                <p className="font-['Barlow_Condensed'] font-bold text-[oklch(0.16_0.005_260)] text-2xl mb-2">Mensagem Enviada!</p>
                <p className="font-['Source_Sans_3'] text-[oklch(0.5_0.01_260)] text-sm">Entraremos em contacto em breve.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block font-['Barlow_Condensed'] font-semibold text-[oklch(0.35_0.01_260)] text-xs tracking-wider uppercase mb-2">Nome *</label>
                    <input type="text" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} placeholder="O seu nome" className={inputClass} />
                  </div>
                  <div>
                    <label className="block font-['Barlow_Condensed'] font-semibold text-[oklch(0.35_0.01_260)] text-xs tracking-wider uppercase mb-2">Telefone</label>
                    <input type="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} placeholder="O seu telefone" className={inputClass} />
                  </div>
                </div>
                <div>
                  <label className="block font-['Barlow_Condensed'] font-semibold text-[oklch(0.35_0.01_260)] text-xs tracking-wider uppercase mb-2">Email *</label>
                  <input type="email" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} placeholder="O seu email" className={inputClass} />
                </div>
                <div>
                  <label className="block font-['Barlow_Condensed'] font-semibold text-[oklch(0.35_0.01_260)] text-xs tracking-wider uppercase mb-2">Mensagem</label>
                  <textarea rows={5} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} placeholder="Comentário ou mensagem" className={`${inputClass} resize-none`} />
                </div>
                <button type="submit" className="w-full bg-[oklch(0.38_0.18_22)] hover:bg-[oklch(0.48_0.20_22)] text-white font-['Barlow_Condensed'] font-bold text-sm tracking-[0.2em] uppercase py-4 flex items-center justify-center gap-2 transition-colors duration-300">
                  <Send size={14} />
                  Enviar Mensagem
                </button>
              </form>
            )}
          </div>

          {/* Info + map */}
          <div className="space-y-6">
            <Placeholder label="Mapa — Luanda, Angola" icon={MapPinned} className="h-64" />

            <div className="border border-[oklch(0.88_0.005_60)] p-8">
              <h3 className="font-['Barlow_Condensed'] font-bold text-[oklch(0.16_0.005_260)] text-xl mb-5">Informações Úteis</h3>
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <Clock size={18} className="text-[oklch(0.38_0.18_22)] flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-['Barlow_Condensed'] font-semibold text-[oklch(0.16_0.005_260)] text-sm uppercase tracking-wide mb-1">Horário</div>
                    <p className="font-['Source_Sans_3'] text-[oklch(0.4_0.01_260)] text-sm">Segunda a Sexta · 08h00 — 17h00</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <MessageCircle size={18} className="text-[oklch(0.38_0.18_22)] flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-['Barlow_Condensed'] font-semibold text-[oklch(0.16_0.005_260)] text-sm uppercase tracking-wide mb-1">WhatsApp</div>
                    <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className="font-['Source_Sans_3'] text-[oklch(0.4_0.01_260)] hover:text-[oklch(0.38_0.18_22)] text-sm transition-colors">
                      Fale connosco diretamente
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <MapPin size={18} className="text-[oklch(0.38_0.18_22)] flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-['Barlow_Condensed'] font-semibold text-[oklch(0.16_0.005_260)] text-sm uppercase tracking-wide mb-1">Endereço</div>
                    <p className="font-['Source_Sans_3'] text-[oklch(0.4_0.01_260)] text-sm">{CONTACT.address}<br />{CONTACT.city}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
