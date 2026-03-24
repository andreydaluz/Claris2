"use client";

import { useEffect, useState } from "react";
import WhatsAppIcon from "./WhatsAppIcon";

const WHATSAPP_URL = "https://wa.me/5521999999999?text=Olá!%20Gostaria%20de%20saber%20mais%20sobre%20o%20Claris%20Casa%20%26%20Clube.";

export default function HeroSection() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  const scrollToForm = () => {
    document.getElementById("contato")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative w-full h-screen min-h-[700px] overflow-hidden">
      {/* Layer 1 — Background image */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: "url('/images/hero-bg.svg')",
          backgroundSize: "cover",
          backgroundPosition: "center 30%",
          backgroundRepeat: "no-repeat",
        }}
      />

      {/* Layer 2 — Dark gradient overlay for readability */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "linear-gradient(180deg, rgba(26,24,22,0.55) 0%, rgba(26,24,22,0.3) 40%, rgba(26,24,22,0.15) 60%, rgba(26,24,22,0.6) 100%)",
        }}
      />

      {/* Layer 3 — Subtle vignette */}
      <div
        className="absolute inset-0 z-[2] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 40%, rgba(26,24,22,0.4) 100%)",
        }}
      />

      {/* Layer 4 — House hero image (foreground) */}
      <div
        className={`absolute bottom-0 left-1/2 z-[5] w-[120%] max-w-[1400px] -translate-x-1/2
          transition-all duration-[1.8s] ease-out
          ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      >
        {/* PLACEHOLDER: Replace with actual house render image */}
        <div
          className="w-full aspect-[16/7] bg-contain bg-bottom bg-no-repeat"
          style={{
            backgroundImage: "url('/images/hero-house.svg')",
          }}
        />
      </div>

      {/* Layer 5 — Atmospheric smoke/fog at bottom */}
      <div
        className="absolute bottom-0 left-0 right-0 z-[6] h-[35vh] pointer-events-none"
        style={{
          backgroundImage: "url('/images/smoke-overlay.svg')",
          backgroundSize: "cover",
          backgroundPosition: "bottom center",
          backgroundRepeat: "no-repeat",
          animation: "smokeFloat 12s ease-in-out infinite",
        }}
      />

      {/* Layer 5b — Second smoke layer for depth */}
      <div
        className="absolute bottom-0 left-0 right-0 z-[7] h-[28vh] pointer-events-none opacity-60"
        style={{
          backgroundImage: "url('/images/smoke-overlay.svg')",
          backgroundSize: "110% auto",
          backgroundPosition: "bottom center",
          backgroundRepeat: "no-repeat",
          animation: "smokeDrift 16s ease-in-out infinite",
          transform: "scaleX(-1)",
        }}
      />

      {/* Layer 6 — Bottom gradient fade to next section */}
      <div
        className="absolute bottom-0 left-0 right-0 z-[8] h-[30vh] pointer-events-none"
        style={{
          background:
            "linear-gradient(to top, var(--color-sand-50) 0%, var(--color-sand-50) 8%, rgba(250,248,245,0.85) 25%, rgba(250,248,245,0.4) 50%, transparent 100%)",
        }}
      />

      {/* Content */}
      <div className="relative z-[10] flex flex-col justify-center h-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <div className="max-w-2xl pt-20 md:pt-0">
          {/* Eyebrow */}
          <p
            className={`eyebrow mb-6 text-white/80 transition-all duration-700 delay-300
              ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            Parque das Rosas &bull; Barra da Tijuca
          </p>

          {/* Headline */}
          <h1
            className={`heading-display text-white text-[clamp(2rem,5.5vw,3.75rem)] mb-6
              transition-all duration-700 delay-500
              ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
          >
            Sua casa. Seu clube.
            <br />
            Sua praia —{" "}
            <span className="italic text-gold-300">no melhor da Barra da Tijuca</span>
          </h1>

          {/* Subheadline */}
          <p
            className={`text-white/80 text-base md:text-lg leading-relaxed mb-8 max-w-xl font-light
              transition-all duration-700 delay-700
              ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            Casas exclusivas de 3 e 4 suítes com até 580m², pensadas para
            famílias que buscam mais espaço, privacidade e qualidade de vida.
          </p>

          {/* Bullets */}
          <ul
            className={`space-y-2.5 mb-10 transition-all duration-700 delay-[900ms]
              ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            {[
              "Condomínio fechado com lazer completo",
              "Gardens privativos e garagem para até 3 carros",
              "Mais de 35% das unidades já comercializadas",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-white/75 text-sm md:text-base">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gold-400 shrink-0" />
                {item}
              </li>
            ))}
          </ul>

          {/* CTAs */}
          <div
            className={`flex flex-col sm:flex-row gap-4 transition-all duration-700 delay-[1100ms]
              ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            <button onClick={scrollToForm} className="btn-gold rounded-sm">
              Receber valores e disponibilidade
            </button>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
              <WhatsAppIcon className="w-4 h-4" />
              Falar com especialista
            </a>
          </div>
        </div>
      </div>

      {/* Overlap block — creates visual bridge to next section */}
      <div
        className="absolute bottom-0 left-0 right-0 z-[9] h-24 md:h-32"
        style={{
          background: "var(--color-sand-50)",
          clipPath: "ellipse(75% 100% at 50% 100%)",
        }}
      />
    </section>
  );
}
