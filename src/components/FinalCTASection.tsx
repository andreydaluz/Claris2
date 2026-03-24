"use client";

import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import WhatsAppIcon from "./WhatsAppIcon";

const WHATSAPP_URL = "https://wa.me/5521999999999?text=Olá!%20Quero%20receber%20valores%20e%20disponibilidade%20do%20Claris.";

export default function FinalCTASection() {
  const [ref, isVisible] = useIntersectionObserver(0.1);

  return (
    <section
      id="contato"
      ref={ref}
      className="relative section-padding overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, var(--color-warm-800) 0%, var(--color-warm-900) 100%)",
      }}
    >
      {/* Decorative gold line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-px bg-gold-400" />

      <div className="max-w-3xl mx-auto text-center">
        <p className={`eyebrow mb-4 !text-gold-300 fade-in-up ${isVisible ? "visible" : ""}`}>
          Próximo passo
        </p>
        <h2
          className={`heading-section !text-white mb-6 fade-in-up delay-100 ${isVisible ? "visible" : ""}`}
        >
          Receba valores, plantas e{" "}
          <span className="italic text-gold-300">disponibilidade atualizada</span>
        </h2>
        <p
          className={`text-white/60 text-lg leading-relaxed mb-10 max-w-2xl mx-auto fade-in-up delay-200 ${isVisible ? "visible" : ""}`}
        >
          Fale com um especialista e tenha acesso a todas as informações para
          tomar sua decisão com segurança.
        </p>

        {/* Inline form */}
        <div
          className={`max-w-lg mx-auto p-8 md:p-10 bg-white/5 backdrop-blur-sm border border-white/10 rounded-sm mb-8 fade-in-up delay-300 ${isVisible ? "visible" : ""}`}
        >
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const form = e.target as HTMLFormElement;
              const nome = (form.elements.namedItem("nome") as HTMLInputElement).value;
              const whatsapp = (form.elements.namedItem("whatsapp") as HTMLInputElement).value;
              const msg = `Olá! Meu nome é ${nome}. Meu WhatsApp é ${whatsapp}. Gostaria de receber detalhes do Claris Casa & Clube.`;
              window.open(`https://wa.me/5521999999999?text=${encodeURIComponent(msg)}`, "_blank");
            }}
            className="space-y-4"
          >
            <input
              name="nome"
              type="text"
              placeholder="Seu nome"
              required
              className="w-full px-5 py-4 bg-white/10 border border-white/15 rounded-sm text-white placeholder:text-white/40 text-sm focus:outline-none focus:border-gold-400 transition-colors"
            />
            <input
              name="whatsapp"
              type="tel"
              placeholder="Seu WhatsApp"
              required
              className="w-full px-5 py-4 bg-white/10 border border-white/15 rounded-sm text-white placeholder:text-white/40 text-sm focus:outline-none focus:border-gold-400 transition-colors"
            />
            <button type="submit" className="btn-gold rounded-sm w-full">
              Quero receber detalhes
            </button>
          </form>
          <p className="text-white/30 text-xs mt-4">
            Um especialista da CH Barra entrará em contato com você.
          </p>
        </div>

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={`btn-whatsapp fade-in-up delay-400 ${isVisible ? "visible" : ""}`}
        >
          <WhatsAppIcon className="w-5 h-5" />
          Falar no WhatsApp agora
        </a>
      </div>
    </section>
  );
}
