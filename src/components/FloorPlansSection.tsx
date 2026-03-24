"use client";

import { useState } from "react";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import WhatsAppIcon from "./WhatsAppIcon";

const WHATSAPP_BASE = "https://wa.me/5521999999999?text=";

interface FloorPlan {
  id: string;
  tabLabel: string;
  title: string;
  area: string;
  image: string;
  highlights: string[];
  whatsappMsg: string;
}

const floorPlans: FloorPlan[] = [
  {
    id: "3suites",
    tabLabel: "3 Suítes",
    title: "Casa 3 suítes — 318m²",
    area: "318m²",
    image: "/images/planta-3suites.svg",
    highlights: [
      "Integração entre sala e área externa",
      "Opção com garden privativo",
      "Terraço e cobertura",
    ],
    whatsappMsg: "Olá! Gostaria de receber a planta da casa de 3 suítes do Claris.",
  },
  {
    id: "4suites",
    tabLabel: "4 Suítes",
    title: "Casa 4 suítes — 580m²",
    area: "580m²",
    image: "/images/planta-4suites.svg",
    highlights: [
      "Suíte master com closet e varanda",
      "Espaço gourmet integrado",
      "Garagem para 3 carros",
    ],
    whatsappMsg: "Olá! Gostaria de receber a planta da casa de 4 suítes do Claris.",
  },
  {
    id: "implantacao",
    tabLabel: "Implantação",
    title: "Implantação do Condomínio",
    area: "99 casas",
    image: "/images/planta-implantacao.svg",
    highlights: [
      "Áreas de lazer distribuídas",
      "Ruas internas planejadas",
      "Paisagismo integrado à natureza",
    ],
    whatsappMsg: "Olá! Gostaria de ver a implantação do condomínio Claris.",
  },
];

export default function FloorPlansSection() {
  const [active, setActive] = useState(0);
  const [ref, isVisible] = useIntersectionObserver(0.1);
  const plan = floorPlans[active];

  return (
    <section
      id="plantas"
      ref={ref}
      className="section-padding bg-white"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <p className={`eyebrow mb-4 fade-in-up ${isVisible ? "visible" : ""}`}>
            Plantas
          </p>
          <h2 className={`heading-section text-warm-800 mb-4 fade-in-up delay-100 ${isVisible ? "visible" : ""}`}>
            Escolha a planta ideal{" "}
            <span className="italic text-gold-500">para sua família</span>
          </h2>
          <p className={`body-large max-w-2xl mx-auto fade-in-up delay-200 ${isVisible ? "visible" : ""}`}>
            Explore as opções disponíveis e encontre a configuração ideal para o
            seu momento de vida.
          </p>
        </div>

        {/* Tabs */}
        <div className={`flex justify-center gap-2 mb-10 fade-in-up delay-300 ${isVisible ? "visible" : ""}`}>
          {floorPlans.map((fp, i) => (
            <button
              key={fp.id}
              onClick={() => setActive(i)}
              className={`px-6 py-3 text-sm font-medium tracking-wider uppercase rounded-sm transition-all duration-300
                ${active === i
                  ? "bg-warm-900 text-white"
                  : "bg-sand-100 text-warm-500 hover:bg-sand-200"
                }`}
            >
              {fp.tabLabel}
            </button>
          ))}
        </div>

        {/* Content with smooth tab transition */}
        <div
          key={plan.id}
          className={`grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-start fade-in-up delay-400 ${isVisible ? "visible" : ""}`}
          style={{ animation: "fadeSlide 0.5s ease-out" }}
        >
          {/* Image — takes 3/5 width */}
          <div className="lg:col-span-3 relative">
            <div className="relative aspect-[4/3] rounded-sm overflow-hidden bg-sand-100 border border-sand-200">
              <div
                className="absolute inset-0 transition-opacity duration-500"
                style={{
                  backgroundImage: `url('${plan.image}')`,
                  backgroundSize: "contain",
                  backgroundPosition: "center",
                  backgroundRepeat: "no-repeat",
                }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="bg-white/80 backdrop-blur-sm px-4 py-2 rounded text-warm-400 text-sm">
                  {plan.title}
                </span>
              </div>
            </div>
          </div>

          {/* Details — takes 2/5 width */}
          <div className="lg:col-span-2 flex flex-col justify-center">
            <span className="eyebrow mb-2">{plan.area}</span>
            <h3 className="font-[family-name:var(--font-heading)] text-2xl md:text-3xl text-warm-800 mb-6">
              {plan.title}
            </h3>

            <ul className="space-y-3 mb-8">
              {plan.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3 text-warm-500 text-sm">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gold-400 shrink-0" />
                  {h}
                </li>
              ))}
            </ul>

            <div className="space-y-3">
              <button
                onClick={() => {
                  /* Lightbox / modal could go here */
                  window.open(plan.image, "_blank");
                }}
                className="btn-secondary rounded-sm w-full"
              >
                Ver planta ampliada
              </button>
              <a
                href={`${WHATSAPP_BASE}${encodeURIComponent(plan.whatsappMsg)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp w-full"
              >
                <WhatsAppIcon className="w-4 h-4" />
                Receber planta no WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* General CTA */}
        <div className={`text-center mt-14 fade-in-up delay-500 ${isVisible ? "visible" : ""}`}>
          <a
            href={`${WHATSAPP_BASE}${encodeURIComponent("Olá! Gostaria de saber sobre a disponibilidade do Claris Casa & Clube.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary rounded-sm"
          >
            Falar com especialista sobre disponibilidade
          </a>
        </div>
      </div>
    </section>
  );
}
