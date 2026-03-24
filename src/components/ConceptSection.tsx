"use client";

import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";

const WHATSAPP_URL = "https://wa.me/5521999999999?text=Olá!%20Gostaria%20de%20ver%20detalhes%20do%20Claris%20Casa%20%26%20Clube.";

const concepts = [
  {
    label: "Casa",
    title: "Espaço, conforto e privacidade",
    description:
      "Casas amplas e bem distribuídas, projetadas para o dia a dia de famílias que valorizam qualidade em cada detalhe.",
    image: "/images/concept-casa.svg",
  },
  {
    label: "Praia",
    title: "A poucos minutos do mar",
    description:
      "Acesso facilitado à praia, com conexão direta ao lifestyle da Barra da Tijuca e toda sua infraestrutura.",
    image: "/images/concept-praia.svg",
  },
  {
    label: "Clube",
    title: "Lazer completo, todos os dias",
    description:
      "Lazer dentro do condomínio, com segurança e comodidade para toda a família aproveitar sem sair de casa.",
    image: "/images/concept-clube.svg",
  },
];

export default function ConceptSection() {
  const [ref, isVisible] = useIntersectionObserver(0.1);

  return (
    <section
      id="conceito"
      ref={ref}
      className="section-padding bg-white"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 md:mb-20">
          <p className={`eyebrow mb-4 fade-in-up ${isVisible ? "visible" : ""}`}>
            Conceito
          </p>
          <h2 className={`heading-section text-warm-800 fade-in-up delay-100 ${isVisible ? "visible" : ""}`}>
            Um estilo de vida completo,{" "}
            <span className="italic text-gold-500">todos os dias</span>
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-10 mb-14">
          {concepts.map((item, i) => (
            <div
              key={item.label}
              className={`group relative overflow-hidden rounded-sm
                fade-in-up delay-${(i + 2) * 100} ${isVisible ? "visible" : ""}`}
            >
              {/* Image placeholder */}
              <div className="relative aspect-[3/4] overflow-hidden">
                <div
                  className="absolute inset-0 bg-warm-200 transition-transform duration-700 ease-out group-hover:scale-105"
                  style={{
                    backgroundImage: `url('${item.image}')`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-warm-900/70 via-warm-900/20 to-transparent" />

                {/* Label chip */}
                <div className="absolute top-6 left-6">
                  <span className="inline-block px-4 py-1.5 bg-white/15 backdrop-blur-sm text-white text-xs font-medium tracking-widest uppercase rounded-full border border-white/20">
                    {item.label}
                  </span>
                </div>

                {/* Text */}
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                  <h3 className="font-[family-name:var(--font-heading)] text-xl md:text-2xl text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-white/75 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className={`text-center fade-in-up delay-500 ${isVisible ? "visible" : ""}`}>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-primary rounded-sm">
            Ver detalhes do empreendimento
          </a>
        </div>
      </div>
    </section>
  );
}
