import Image from "next/image";
import Link from "next/link";

const links = [
  { href: "#academia", label: "La Academia" },
  { href: "#proceso", label: "Proceso" },
  { href: "#clases", label: "Clases" },
  { href: "#experiencias", label: "Galería" },
  { href: "#contacto", label: "Contacto" },
];

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-[5%] py-4 bg-gradient-to-b from-bg/95 to-transparent">
      <div className="flex items-center gap-3">
        {/* Reemplazar /public/logo-icono.png por el recorte del logo (tambor + mano, sin texto) */}
        <Image
          src="/logo-icono.png"
          alt="Baquetas y Timbales"
          width={54}
          height={40}
          className="h-[54px] w-auto"
          priority
        />
        <div className="leading-tight">
          <b className="block font-display text-[0.9rem] tracking-wide">
            BAQUETAS &amp; TIMBALES
          </b>
          <span className="block text-[0.58rem] tracking-[0.14em] text-red font-semibold">
            ESCUELA DE TALENTOS
          </span>
        </div>
      </div>

      <div className="hidden md:flex gap-7 text-[0.76rem] tracking-wide uppercase font-medium">
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className="opacity-75 hover:opacity-100 hover:text-gold transition"
          >
            {l.label}
          </Link>
        ))}
      </div>

      <div className="hidden md:flex gap-4 text-[0.75rem] tracking-wide opacity-80">
        <a href="https://www.instagram.com/escueladetalentos_bt/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <rect x="2" y="2" width="20" height="20" rx="5" />
            <circle cx="12" cy="12" r="4.5" />
            <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
          </svg>
        </a>
        <a href="https://wa.me/56940512272" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M20.5 3.5a10 10 0 0 0-16.9 10.7L2 21l6.9-1.6A10 10 0 1 0 20.5 3.5Z" />
            <path d="M8.5 8.5c0 4 3 7 7 7 .5 0 1-.3 1.2-.8l.5-1.2a1 1 0 0 0-.5-1.2l-1.7-.8a1 1 0 0 0-1.1.2l-.5.5a6 6 0 0 1-2.6-2.6l.5-.5a1 1 0 0 0 .2-1.1l-.8-1.7A1 1 0 0 0 9.5 6l-1.2.5c-.5.2-.8.7-.8 1.2Z" fill="currentColor" stroke="none" />
          </svg>
        </a>
      </div>
    </nav>
  );
}
