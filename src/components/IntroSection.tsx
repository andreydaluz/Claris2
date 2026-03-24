"use client";

import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";

const WHATSAPP_URL = "https://wa.me/5521999999999?text=Olá!%20Gostaria%20de%20saber%20mais%20sobre%20o%20Claris%20Casa%20%26%20Clube.";

const blocks = [
  {
    title: "Mais espaço para a família",
    description:
      "Ambientes amplos e integrados que acompanham o crescimento e as necessidades da sua família.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 32 32" stroke="currentColor" strokeWidth="1.2">
        <rect x="4" y="8" width="24" height="18" rx="2" />
        <path d="M4 14h24M12 8v18" />
      </svg>
    ),
  },
  {
    title: "Privacidade de casa com segurança de condomínio",
    description:
      "A liberdade de uma casa própria com toda a estrutura e tranquilidade de um condomínio fechado.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 32 32" stroke="currentColor" strokeWidth="1.2">
        <path d="M16 3L3 13h3v14h8v-8h4v8h8V13h3L16 3z" />
      </svg>
    ),
  },
  {
    title: "Um novo estilo de vida na Barra",
    description:
      "Praia, lazer e natureza a poucos passos. Uma rotina com mais qualidade e menos estresse.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 32 32" stroke="currentColor" strokeWidth="1.2">
        <circle cx="16" cy="10" r="5" />
        <path d="M3 28c0-7 5.8-13 13-13s13 6 13 13" />
      </svg>
    ),
  },
];

const delayClasses = ["delay-200", "delay-300", "delay-400"];

export default function IntroSection() {
  const [ref, isVisible] = useIntersectionObserver(0.1);

  return (
    <section
      id="sobre"
      ref={ref}
      className="relative section-padding bg-sand-50 -mt-16 md:-mt-20 pt-24 md:pt-28"
    >
      {/* Decorative top element */}
      <div className="absolute top-8 left-1/2 -translate-x-1/2 w-12 h-px bg-gold-400 opacity-40" />

      <div className="max-w-5xl mx-auto text-center">
        {/* Title */}
        <h2
          className={`heading-section text-warm-800 mb-8 fade-in-up ${isVisible ? "visible" : ""}`}
        >
          Sua vida mudou.
          <br />
          <span className="italic text-gold-500">Sua casa precisa acompanhar.</span>
        </h2>

        {/* Copy */}
        <div
          className={`max-w-3xl mx-auto mb-16 fade-in-up delay-200 ${isVisible ? "visible" : ""}`}
        >
          <p className="body-large mb-6">
            Muitas famílias que escolheram o Claris não estavam procurando um
            novo imóvel — até perceberem que o espaço atual já não atendia mais
            sua rotina.
          </p>
          <p className="body-large">
            Se você busca mais liberdade para os filhos, mais conforto no dia a
            dia e mais privacidade para viver, este é um novo momento para
            evoluir.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-14">
          {blocks.map((block, i) => (
            <div
              key={block.title}
              className={`group p-8 md:p-10 bg-white rounded-sm border border-sand-200
                hover:border-gold-300 hover:shadow-lg
                transition-all duration-500 ease-out
                fade-in-up ${delayClasses[i]} ${isVisible ? "visible" : ""}`}
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-sand-100 text-gold-500 mb-6 group-hover:bg-gold-500 group-hover:text-white transition-colors duration-400">
                {block.icon}
              </div>
              <h3 className="font-[family-name:var(--font-heading)] text-lg md:text-xl text-warm-800 mb-3">
                {block.title}
              </h3>
              <p className="text-warm-400 text-sm leading-relaxed">
                {block.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className={`fade-in-up delay-600 ${isVisible ? "visible" : ""}`}>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-primary rounded-sm">
            Quero entender mais sobre o projeto
          </a>
        </div>
      </div>
    </section>
  );
}
