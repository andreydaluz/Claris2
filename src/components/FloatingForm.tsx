"use client";

import { useState, useEffect } from "react";

export default function FloatingForm() {
  const [isOpen, setIsOpen] = useState(false);
  const [showDesktop, setShowDesktop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowDesktop(window.scrollY > window.innerHeight * 0.5);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const nome = (form.elements.namedItem("nome_float") as HTMLInputElement).value;
    const whatsapp = (form.elements.namedItem("whatsapp_float") as HTMLInputElement).value;
    const msg = `Olá! Meu nome é ${nome}. Meu WhatsApp é ${whatsapp}. Gostaria de receber detalhes do Claris Casa & Clube.`;
    window.open(`https://wa.me/5521999999999?text=${encodeURIComponent(msg)}`, "_blank");
  };

  return (
    <>
      {/* Desktop — Floating sidebar form */}
      <div
        className={`hidden lg:block fixed right-6 top-1/2 -translate-y-1/2 z-50 
          w-[280px] transition-all duration-500 ease-out
          ${showDesktop ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8 pointer-events-none"}`}
      >
        <div className="bg-white rounded-sm shadow-2xl shadow-warm-900/10 border border-sand-200 overflow-hidden">
          <div className="px-6 py-5 bg-warm-900">
            <p className="text-white text-sm font-medium">Receba informações</p>
            <p className="text-white/50 text-xs mt-1">Retorno rápido e sem compromisso</p>
          </div>
          <form onSubmit={handleSubmit} className="p-6 space-y-3">
            <input
              name="nome_float"
              type="text"
              placeholder="Seu nome"
              required
              className="w-full px-4 py-3 bg-sand-50 border border-sand-200 rounded-sm text-sm text-warm-800 placeholder:text-warm-400 focus:outline-none focus:border-gold-400 transition-colors"
            />
            <input
              name="whatsapp_float"
              type="tel"
              placeholder="Seu WhatsApp"
              required
              className="w-full px-4 py-3 bg-sand-50 border border-sand-200 rounded-sm text-sm text-warm-800 placeholder:text-warm-400 focus:outline-none focus:border-gold-400 transition-colors"
            />
            <button type="submit" className="btn-gold rounded-sm w-full !py-3 !text-xs">
              Quero receber detalhes
            </button>
          </form>
          <p className="px-6 pb-4 text-warm-400 text-[10px] leading-relaxed">
            Um especialista da CH Barra entrará em contato com você.
          </p>
        </div>
      </div>

      {/* Mobile — Fixed bottom bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50">
        {/* Expanded form */}
        <div
          className={`bg-white border-t border-sand-200 shadow-2xl shadow-warm-900/20 transition-all duration-400 ease-out overflow-hidden
            ${isOpen ? "max-h-[350px] opacity-100" : "max-h-0 opacity-0"}`}
        >
          <div className="p-5">
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm font-medium text-warm-800">Receba informações</p>
              <button
                onClick={() => setIsOpen(false)}
                className="text-warm-400 hover:text-warm-600 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                name="nome_float"
                type="text"
                placeholder="Seu nome"
                required
                className="w-full px-4 py-3.5 bg-sand-50 border border-sand-200 rounded-sm text-sm text-warm-800 placeholder:text-warm-400 focus:outline-none focus:border-gold-400 transition-colors"
              />
              <input
                name="whatsapp_float"
                type="tel"
                placeholder="Seu WhatsApp"
                required
                className="w-full px-4 py-3.5 bg-sand-50 border border-sand-200 rounded-sm text-sm text-warm-800 placeholder:text-warm-400 focus:outline-none focus:border-gold-400 transition-colors"
              />
              <button type="submit" className="btn-gold rounded-sm w-full">
                Quero receber detalhes
              </button>
            </form>
            <p className="text-warm-400 text-[10px] mt-3 text-center">
              Um especialista da CH Barra entrará em contato com você.
            </p>
          </div>
        </div>

        {/* Collapsed bar */}
        {!isOpen && (
          <div className="bg-warm-900 px-4 py-3 flex items-center justify-between">
            <div className="text-white">
              <p className="text-xs font-medium">Claris Casa & Clube</p>
              <p className="text-[10px] text-white/50">Unidades a partir de 318m²</p>
            </div>
            <button
              onClick={() => setIsOpen(true)}
              className="px-5 py-2.5 bg-gold-500 text-white text-xs font-medium uppercase tracking-wider rounded-sm hover:bg-gold-600 transition-colors"
            >
              Saiba mais
            </button>
          </div>
        )}
      </div>
    </>
  );
}
