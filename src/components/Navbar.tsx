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
        <a href="https://www.instagram.com/escueladetalentos_bt/" target="_blank" rel="noopener noreferrer">IG</a>
        <a href="https://wa.me/56940512272" target="_blank" rel="noopener noreferrer">WhatsApp</a>
      </div>
    </nav>
  );
}
