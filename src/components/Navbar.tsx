"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#academia", label: "La Academia" },
  { href: "#proceso", label: "Proceso" },
  { href: "#clases", label: "Clases" },
  { href: "#experiencias", label: "Galería" },
  { href: "#contacto", label: "Contacto" },
];

const INSTAGRAM = "https://www.instagram.com/escueladetalentos_bt/";
const WHATSAPP =
  "https://wa.me/56940512272?text=Hola%2C%20quiero%20saber%20m%C3%A1s%20sobre%20las%20clases";

function InstagramIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  // Fondo sólido al hacer scroll
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      if (window.scrollY < 300) setActive(null);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Sección activa (resalta el link del menú)
  useEffect(() => {
    const ids = links.map((l) => l.href.slice(1));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting && window.scrollY >= 300) setActive(e.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  // Cerrar el menú móvil con Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled || open;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        solid
          ? "bg-bg/90 backdrop-blur-md border-b border-line"
          : "bg-gradient-to-b from-bg/95 to-transparent border-b border-transparent"
      }`}
    >
      <div
        className={`flex items-center justify-between gap-4 px-[5%] transition-all duration-300 ${
          scrolled ? "py-2" : "py-4"
        }`}
      >
        <a href="#" className="flex items-center gap-3" aria-label="Baquetas y Timbales — inicio">
          <Image
            src="/logo-icono.png"
            alt=""
            width={87}
            height={54}
            sizes="90px"
            className={`w-auto transition-all duration-300 ${scrolled ? "h-[40px]" : "h-[54px]"}`}
            priority
          />
          <div className="leading-tight">
            <b className="block font-display text-[0.78rem] sm:text-[0.9rem] tracking-wide">
              BAQUETAS &amp; TIMBALES
            </b>
            <span className="block text-[0.52rem] sm:text-[0.58rem] tracking-[0.14em] text-red font-semibold">
              ESCUELA DE TALENTOS
            </span>
          </div>
        </a>

        <div className="hidden lg:flex gap-7 text-[0.76rem] tracking-wide uppercase font-medium">
          {links.map((l) => {
            const isActive = active === l.href.slice(1);
            return (
              <a
                key={l.href}
                href={l.href}
                aria-current={isActive ? "true" : undefined}
                className={`relative py-1 transition ${
                  isActive ? "text-gold opacity-100" : "opacity-75 hover:opacity-100 hover:text-gold"
                } after:absolute after:left-0 after:-bottom-0.5 after:h-[2px] after:bg-gold after:transition-all after:duration-300 ${
                  isActive ? "after:w-full" : "after:w-0"
                }`}
              >
                {l.label}
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-4">
          <a
            href={INSTAGRAM}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="hidden lg:block opacity-80 hover:opacity-100 hover:text-gold transition"
          >
            <InstagramIcon />
          </a>
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:inline-flex items-center px-5 py-2.5 text-[0.72rem] tracking-[0.08em] uppercase font-semibold bg-gold text-bg border border-gold hover:bg-gold-soft transition rounded-sm"
          >
            Escríbenos
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            aria-controls="menu-movil"
            className="lg:hidden flex items-center justify-center w-11 h-11 -mr-2 text-white"
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {open && (
        <div id="menu-movil" className="lg:hidden px-[5%] pb-6 pt-2 border-t border-line">
          <div className="flex flex-col">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-3.5 border-b border-line text-[0.9rem] tracking-wide uppercase font-medium hover:text-gold transition"
              >
                {l.label}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-4 mt-5">
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 text-center px-5 py-3 text-[0.78rem] tracking-[0.08em] uppercase font-semibold bg-gold text-bg border border-gold rounded-sm"
            >
              Escríbenos por WhatsApp
            </a>
            <a
              href={INSTAGRAM}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex items-center justify-center w-12 h-12 border border-white/30 rounded-sm hover:text-gold hover:border-gold transition"
            >
              <InstagramIcon />
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
