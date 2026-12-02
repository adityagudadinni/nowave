"use client";

import { MessageCircle } from "lucide-react";

export const WHATSAPP_NUMBER = "919008103547";
export const DEFAULT_WHATSAPP_MESSAGE =
  "Hi NoWave team! I visited your website and I'm interested in booking a Free 2–4 Day Trial of the NoWave table-service lamps for my café/restaurant. Please share the details!";

export const getWhatsAppLink = (message = DEFAULT_WHATSAPP_MESSAGE) => {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};

export default function FloatingWhatsApp() {
  return (
    <aside
      aria-label="Direct WhatsApp contact"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex items-center group pointer-events-auto"
    >
      {/* Tooltip badge */}
      <span className="hidden sm:inline-block mr-3 px-3.5 py-1.5 rounded-full bg-burgundy border border-cream-beige/40 text-cream-beige-light text-xs font-medium shadow-editorialCard opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
        Book Trial on WhatsApp
      </span>

      <a
        href={getWhatsAppLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with NoWave on WhatsApp (+91 9008103547)"
        className="relative flex items-center justify-center w-14 h-14 rounded-full bg-[#1F6E43] hover:bg-[#185735] text-white shadow-[0_10px_25px_rgba(31,110,67,0.38)] active:scale-95 transition-all duration-200 border-2 border-cream-beige-light"
      >
        {/* Subtle breathing ripple */}
        <span className="absolute -inset-1 rounded-full bg-[#1F6E43]/30 animate-ping -z-10" />
        <MessageCircle className="w-7 h-7 fill-white text-[#1F6E43]" />
      </a>
    </aside>
  );
}
