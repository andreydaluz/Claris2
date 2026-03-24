"use client";

import { useState, useEffect } from "react";
import WhatsAppIcon from "./WhatsAppIcon";

const WHATSAPP_URL = "https://wa.me/5521999999999?text=Olá!%20Gostaria%20de%20saber%20mais%20sobre%20o%20Claris%20Casa%20%26%20Clube.";

export default function WhatsAppFloat() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShow(true), 2000);
    return () => clearTimeout(t);
  }, []);

  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`fixed bottom-20 lg:bottom-8 right-5 z-[60] flex items-center justify-center
        w-14 h-14 bg-[#25d366] rounded-full shadow-lg
        transition-all duration-500 ease-out
        hover:scale-110 hover:shadow-xl
        ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"}`}
      style={{
        animation: show ? "pulseGlow 3s ease-in-out infinite" : "none",
      }}
      aria-label="Falar no WhatsApp"
    >
      <WhatsAppIcon className="w-7 h-7 text-white" />
    </a>
  );
}
