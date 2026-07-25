'use client';

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Phone, X } from "lucide-react";
import Image from "next/image";
import {
  PHONE_LINK, PHONE_DISPLAY,
  PHONE_UA_LINK, PHONE_UA_DISPLAY,
  VIBER_LINK, TELEGRAM_LINK, WHATSAPP_LINK,
  VIBER_UA_LINK, TELEGRAM_UA_LINK, WHATSAPP_UA_LINK,
} from "@/lib/constants";

const kyivMessengers = [
  { href: VIBER_LINK, icon: "/icons/viber.svg", label: "Viber" },
  { href: TELEGRAM_LINK, icon: "/icons/telegram.svg", label: "Telegram" },
  { href: WHATSAPP_LINK, icon: "/icons/whatsapp.svg", label: "WhatsApp" },
];

const uaMessengers = [
  { href: VIBER_UA_LINK, icon: "/icons/viber.svg", label: "Viber UA" },
  { href: TELEGRAM_UA_LINK, icon: "/icons/telegram.svg", label: "Telegram UA" },
  { href: WHATSAPP_UA_LINK, icon: "/icons/whatsapp.svg", label: "WhatsApp UA" },
];

export default function FloatingCall() {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const pathname = usePathname();
  const isUkraine = pathname.startsWith("/ukraine");

  useEffect(() => {
    const handleScroll = () => setIsVisible(window.scrollY > 300);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <aside className="fixed bottom-6 right-4 sm:right-8 lg:right-12 z-50 flex flex-col items-end pointer-events-none">
      {isOpen && (
        <div className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm pointer-events-auto transition-opacity"
          onClick={() => setIsOpen(false)} />
      )}

      <div className={`relative z-50 flex flex-col items-end gap-3 transition-all duration-500 pointer-events-auto ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}>

        <nav className={`flex flex-col items-end gap-3 mb-2 transition-all duration-300 origin-bottom ${
          isOpen ? "scale-100 opacity-100" : "scale-50 opacity-0 pointer-events-none"
        }`}>

          {isUkraine ? (
            <>
              {/* Перший номер */}
              <a href={PHONE_UA_LINK}
                className="flex items-center gap-2 bg-white rounded-full shadow-xl px-4 h-12 hover:scale-105 transition-transform border border-gray-100"
                aria-label={`Зателефонувати ${PHONE_UA_DISPLAY}`}>
                <Phone size={16} className="text-[#F97316] fill-[#F97316] shrink-0" />
                <span className="text-sm font-bold text-[#1E3A5F] whitespace-nowrap">{PHONE_UA_DISPLAY}</span>
              </a>

              {/* Месенджери першого номера */}
              {kyivMessengers.map((m) => (
                <a key={m.label} href={m.href} target="_blank" rel="noopener noreferrer"
                  aria-label={`Написати у ${m.label}`}
                  className="w-12 h-12 rounded-full shadow-xl flex items-center justify-center hover:scale-110 transition-transform">
                  <Image src={m.icon} alt="" width={24} height={24} unoptimized />
                </a>
              ))}

              {/* Розділювач */}
              <div className="w-12 h-px bg-white/40 my-1" />

              {/* Другий номер */}
              <a href={PHONE_LINK}
                className="flex items-center gap-2 bg-white rounded-full shadow-xl px-4 h-12 hover:scale-105 transition-transform border border-gray-100"
                aria-label={`Зателефонувати ${PHONE_DISPLAY}`}>
                <Phone size={16} className="text-[#F97316] fill-[#F97316] shrink-0" />
                <span className="text-sm font-bold text-[#1E3A5F] whitespace-nowrap">{PHONE_DISPLAY}</span>
              </a>

              {/* Месенджери другого номера */}
              {uaMessengers.map((m) => (
                <a key={m.label} href={m.href} target="_blank" rel="noopener noreferrer"
                  aria-label={`Написати у ${m.label}`}
                  className="w-12 h-12 rounded-full shadow-xl flex items-center justify-center hover:scale-110 transition-transform">
                  <Image src={m.icon} alt="" width={24} height={24} unoptimized />
                </a>
              ))}
            </>
          ) : (
            <>
              {/* Київ — один номер */}
              <a href={PHONE_LINK}
                className="w-12 h-12 rounded-full bg-white shadow-xl flex items-center justify-center hover:scale-110 transition-transform border border-gray-100"
                aria-label={`Зателефонувати ${PHONE_DISPLAY}`}>
                <Phone size={20} className="text-[#F97316] fill-[#F97316]" />
              </a>

              {kyivMessengers.map((m) => (
                <a key={m.label} href={m.href} target="_blank" rel="noopener noreferrer"
                  aria-label={`Написати у ${m.label}`}
                  className="w-12 h-12 rounded-full shadow-xl flex items-center justify-center hover:scale-110 transition-transform">
                  <Image src={m.icon} alt="" width={24} height={24} unoptimized />
                </a>
              ))}
            </>
          )}
        </nav>

        <div className="relative">
          {!isOpen && (
            <span className="absolute inset-0 rounded-full bg-[#F97316] animate-ping opacity-40" />
          )}
          <button onClick={() => setIsOpen(!isOpen)}
            className={`w-14 h-14 sm:w-16 sm:h-16 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 relative z-10 ${
              isOpen ? "bg-gray-800 rotate-90" : "bg-[#F97316]"
            }`}
            aria-label={isOpen ? "Закрити меню" : "Відкрити контакти"}>
            {isOpen ? <X size={28} className="text-white" /> : <Phone size={28} className="text-white fill-white" />}
          </button>
        </div>
      </div>
    </aside>
  );
}