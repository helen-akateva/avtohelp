"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Phone, Menu, X } from "lucide-react";
import {
  PHONE_DISPLAY, PHONE_LINK,
  PHONE_UA_DISPLAY, PHONE_UA_LINK,
} from "@/lib/constants";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const isUkraine = pathname.startsWith("/ukraine");
  const isSubPage =
    pathname.startsWith("/oblast/") ||
    pathname.startsWith("/kyiv/") ||
    pathname.startsWith("/ukraine");

  const p = (anchor: string) => (isSubPage ? `#${anchor}` : `/#${anchor}`);
  const navLinks = [
    { name: "Послуги", href: p("services") },
    { name: "Ціни", href: p("prices") },
    { name: "Локації", href: p("zones") },
    { name: "FAQ", href: p("faq") },
  ];

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setIsOpen(false);
    };
    window.addEventListener("resize", handleResize);
    document.body.style.overflow = isOpen ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("resize", handleResize);
    };
  }, [isOpen]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#1E3A5F] shadow-xl">
      <div className="max-w-7xl mx-auto px-4 h-16 md:h-16 lg:h-20 flex flex-row lg:flex-row lg:items-center justify-between gap-3 relative">
        
        {/* Логотип */}
        <Link
          href="/ukraine"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex flex-col leading-tight z-[60] flex-shrink-0"
        >
          <div className="text-xl sm:text-2xl font-black tracking-tight">
            <span className="text-white">Avto</span>
            <span className="text-[#F97316]">Help</span>
          </div>
          <span className="text-[10px] text-[#F97316] uppercase tracking-tighter font-bold">
            Евакуатор по всій Україні
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}
              className="text-base font-bold text-white/90 hover:text-[#F97316] transition-colors whitespace-nowrap">
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Desktop: номери */}
        <div className="hidden lg:flex items-center gap-3">
          <a href={PHONE_LINK}
            className="flex items-center gap-2 font-black text-white hover:text-[#F97316] group transition-all">
            <div className="bg-[#F97316] p-1.5 rounded-lg group-hover:bg-white transition-colors">
              <Phone size={18} className="text-white group-hover:text-[#F97316] fill-current" />
            </div>
            <span className="text-base whitespace-nowrap">{PHONE_DISPLAY}</span>
          </a>
          {isUkraine && (
            <>
              <span className="text-white/30">|</span>
              <a href={PHONE_UA_LINK}
                className="flex items-center gap-2 font-black text-white hover:text-[#F97316] group transition-all">
                <div className="bg-[#F97316] p-1.5 rounded-lg group-hover:bg-white transition-colors">
                  <Phone size={18} className="text-white group-hover:text-[#F97316] fill-current pointer-events-none" />
                </div>
                <span className="text-base whitespace-nowrap">{PHONE_UA_DISPLAY}</span>
              </a>
            </>
          )}
        </div>

        {/* Tablet: номери */}
        <div className="hidden md:flex lg:hidden items-center gap-3 z-[60]">
          <a href={PHONE_LINK} className="flex items-center gap-2 font-black text-white">
            <div className="bg-[#F97316] p-1.5 rounded-full">
              <Phone size={16} className="text-white fill-current pointer-events-none" />
            </div>
            <span className="text-sm whitespace-nowrap">{PHONE_DISPLAY}</span>
          </a>
          {isUkraine && (
            <>
              <span className="text-white/30">|</span>
              <a href={PHONE_UA_LINK} className="flex items-center gap-2 font-black text-white">
                <div className="bg-[#F97316] p-1.5 rounded-full">
                  <Phone size={16} className="text-white fill-current" />
                </div>
                <span className="text-sm whitespace-nowrap">{PHONE_UA_DISPLAY}</span>
              </a>
            </>
          )}
          <button onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-white border border-white/20 rounded-lg"
            aria-label={isOpen ? "Закрити меню" : "Відкрити меню"}
            aria-expanded={isOpen}>
            {isOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>

        {/* Mobile: кнопка дзвінка + бургер */}
        <div className="flex md:hidden items-center gap-3 z-[60]">
          <a href={PHONE_LINK}
            className="bg-[#F97316] p-2.5 rounded-full shadow-lg"
            aria-label="Зателефонувати">
            <Phone size={20} className="text-white fill-current" aria-hidden="true" />
          </a>
          <button onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-white border border-white/20 rounded-lg"
            aria-label={isOpen ? "Закрити меню" : "Відкрити меню"}
            aria-expanded={isOpen}>
            {isOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>

        {/* MOB MENU OVERLAY */}
        <div
          className={`fixed inset-0 bg-[#1E3A5F] z-[50] pt-24 transform transition-transform duration-500 ease-in-out ${isOpen ? "translate-x-0" : "translate-x-full pointer-events-none"} lg:hidden flex flex-col`}
          aria-hidden={!isOpen}
          inert={!isOpen}
        >
          <div className="flex flex-col h-full px-8 overflow-y-auto">
            <nav className="flex flex-col mb-12">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href} onClick={() => setIsOpen(false)}
                  className="text-2xl font-bold py-5 border-b border-white/10 text-white active:text-[#F97316]">
                  {link.name}
                </Link>
              ))}
            </nav>
            <div className="mt-auto pb-12 flex flex-col gap-3">
              <a href={PHONE_LINK}
                className="w-full flex items-center justify-center gap-4 py-4 rounded-2xl bg-[#F97316] text-white font-black text-xl shadow-xl">
                <Phone size={24} className="fill-white pointer-events-none" />
                {PHONE_DISPLAY}
              </a>
              {isUkraine && (
                <a href={PHONE_UA_LINK}
                  className="w-full flex items-center justify-center gap-4 py-4 rounded-2xl bg-white/10 border border-white/20 text-white font-black text-xl shadow-xl">
                  <Phone size={24} className="fill-white pointer-events-none" />
                  {PHONE_UA_DISPLAY}
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}