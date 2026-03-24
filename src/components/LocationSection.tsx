"use client";

import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import WhatsAppIcon from "./WhatsAppIcon";

const WHATSAPP_URL = "https://wa.me/5521999999999?text=Olá!%20Quero%20consultar%20unidades%20disponíveis%20no%20Claris.";

export default function LocationSection() {
  const [ref, isVisible] = useIntersectionObserver(0.1);

  return (
    <section
      id="localizacao"
      ref={ref}
      className="relative section-padding overflow-hidden"
      style={{
        background: "linear-gradient(180deg, var(--color-sand-50) 0%, var(--color-warm-100) 100%)",
      }}
    >
      <div className="max-w-5xl mx-auto text-center">
        <p className={`eyebrow mb-4 fade-in-up ${isVisible ? "visible" : ""}`}>
          Localização &amp; Escassez
        </p>
        <h2
          className={`heading-section text-warm-800 mb-8 fade-in-up delay-100 ${isVisible ? "visible" : ""}`}
        >
          Um endereço privilegiado,
          <br />
          <span className="italic text-gold-500">com unidades limitadas</span>
        </h2>

        <div className={`max-w-3xl mx-auto mb-12 fade-in-up delay-200 ${isVisible ? "visible" : ""}`}>
          <p className="body-large mb-6">
            Localizado no Parque das Rosas, o projeto conta com apenas{" "}
            <strong className="text-warm-800">99 casas</strong> — e mais de 35%
            já foram comercializadas.
          </p>
          <p className="body-large">
            Com entrega prevista para{" "}
            <strong className="text-warm-800">agosto de 2026</strong>, este é o
            momento ideal para garantir sua unidade em um empreendimento com alto
            potencial de valorização.
          </p>
        </div>

        {/* Scarcity visual */}
        <div className={`max-w-md mx-auto mb-14 fade-in-up delay-300 ${isVisible ? "visible" : ""}`}>
          <div className="flex items-center justify-between text-sm text-warm-500 mb-2">
            <span>Unidades comercializadas</span>
            <span className="font-medium text-warm-800">35%+</span>
          </div>
          <div className="w-full h-2 bg-sand-200 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-[1.5s] ease-out"
              style={{
                width: isVisible ? "37%" : "0%",
                background: "linear-gradient(90deg, var(--color-gold-400), var(--color-gold-600))",
              }}
            />
          </div>
          <p className="text-xs text-warm-400 mt-2">
            Restam poucas unidades para esta fase
          </p>
        </div>

        {/* CTAs */}
        <div className={`flex flex-col sm:flex-row justify-center gap-4 fade-in-up delay-400 ${isVisible ? "visible" : ""}`}>
          <button
            onClick={() => document.getElementById("contato")?.scrollIntoView({ behavior: "smooth" })}
            className="btn-gold rounded-sm"
          >
            Consultar unidades disponíveis
          </button>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp"
          >
            <WhatsAppIcon className="w-4 h-4" />
            Falar com um especialista agora
          </a>
        </div>
      </div>
    </section>
  );
}
