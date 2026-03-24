"use client";

import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";

const WHATSAPP_URL = "https://wa.me/5521999999999?text=Olá!%20Gostaria%20de%20receber%20a%20ficha%20técnica%20do%20Claris%20Casa%20%26%20Clube.";

const specs = [
  { value: "3 e 4", label: "Suítes", icon: "🛏" },
  { value: "318–580", label: "m² de área", icon: "📐" },
  { value: "Triplex", label: "Casas", icon: "🏠" },
  { value: "Até 3", label: "Vagas", icon: "🚗" },
  { value: "Garden", label: "Privativo", icon: "🌿" },
];

export default function ProductSection() {
  const [ref, isVisible] = useIntersectionObserver(0.1);

  return (
    <section
      id="produto"
      ref={ref}
      className="section-padding bg-sand-50"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left — Text */}
          <div>
            <p className={`eyebrow mb-4 fade-in-up ${isVisible ? "visible" : ""}`}>
              O Empreendimento
            </p>
            <h2 className={`heading-section text-warm-800 mb-6 fade-in-up delay-100 ${isVisible ? "visible" : ""}`}>
              Um projeto{" "}
              <span className="italic text-gold-500">raro</span> na região
            </h2>
            <p className={`body-large mb-10 fade-in-up delay-200 ${isVisible ? "visible" : ""}`}>
              Em uma das áreas mais valorizadas da Barra da Tijuca, o Claris
              Casa &amp; Clube oferece uma proposta única: morar em uma casa com
              toda a segurança e infraestrutura de um condomínio fechado.
            </p>

            {/* Specs */}
            <div className={`grid grid-cols-2 sm:grid-cols-3 gap-4 mb-10 fade-in-up delay-300 ${isVisible ? "visible" : ""}`}>
              {specs.map((spec) => (
                <div
                  key={spec.label}
                  className="p-5 bg-white rounded-sm border border-sand-200 text-center hover:border-gold-300 transition-colors duration-300"
                >
                  <span className="text-2xl mb-2 block">{spec.icon}</span>
                  <span className="block text-xl font-[family-name:var(--font-heading)] text-warm-800 mb-0.5">
                    {spec.value}
                  </span>
                  <span className="text-warm-400 text-xs uppercase tracking-wider">
                    {spec.label}
                  </span>
                </div>
              ))}
            </div>

            <div className={`fade-in-up delay-400 ${isVisible ? "visible" : ""}`}>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-gold rounded-sm">
                Receber ficha técnica completa
              </a>
            </div>
          </div>

          {/* Right — Image placeholder */}
          <div className={`fade-in-up delay-300 ${isVisible ? "visible" : ""}`}>
            <div className="relative aspect-[4/5] rounded-sm overflow-hidden bg-warm-200">
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage: "url('/images/product-detail.svg')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />
              {/* PLACEHOLDER: Replace /images/product-detail.jpg with actual product image */}
              <div className="absolute inset-0 flex items-center justify-center text-warm-400 text-sm">
                <span className="bg-white/80 backdrop-blur-sm px-4 py-2 rounded">
                  Imagem do empreendimento
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
