import Image from "next/image";
import type { CSSProperties } from "react";
import UnderlineDraw from "./UnderlineDraw";

const step = (i: number) => ({ "--i": i }) as CSSProperties;

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center px-[5%] [@media(max-height:600px)]:pt-28 [@media(max-height:600px)]:pb-10">
      <div className="absolute inset-0">
        {/* Reemplazar /public/hero.jpg por una foto real de presentación en vivo */}
        <Image
          src="/hero.jpg"
          alt="Carlos, fundador de Baquetas & Timbales"
          fill
          className="object-cover"
          style={{ objectPosition: "75% 12%" }}
          priority
        />
        {/* Móvil: la foto (rostro) se ve arriba y el degradado oscurece solo desde donde empieza el texto */}
        <div className="absolute inset-0 md:hidden bg-gradient-to-b from-transparent via-bg/75 via-[38%] to-bg/90" />
        {/* Escritorio: degradado lateral más liviano para que la foto luzca más */}
        <div className="absolute inset-0 hidden md:block bg-gradient-to-r from-bg via-bg/45 via-[42%] to-transparent" />
      </div>

      <div className="hero-seq relative z-10 max-w-[520px]">
        <p style={step(0)} className="hero-rise text-[0.72rem] tracking-[0.24em] uppercase text-gold font-semibold mb-5">
          Escuela de Talentos · Cañete &amp; Curanilahue · desde 2010
        </p>
        <h1 className="font-display uppercase leading-[0.98] text-white text-[clamp(2.2rem,min(6.2vw,10vh),4.6rem)]">
          <span style={step(1)} className="hero-rise block">Ritmo.</span>
          <span style={step(2)} className="hero-rise block">Disciplina.</span>
          <span style={step(3)} className="hero-rise block text-gold">
            <UnderlineDraw>Comunidad.</UnderlineDraw>
          </span>
        </h1>
        <p style={step(5)} className="hero-rise mt-6 text-muted text-[1.05rem] max-w-[380px] leading-relaxed">
          Formamos músicos a través de la percusión.
        </p>
        <a
          href="#academia"
          style={step(6)}
          className="hero-rise inline-flex items-center gap-2 mt-9 px-8 py-4 text-[0.78rem] tracking-[0.08em] uppercase font-semibold bg-gold text-bg border border-gold hover:bg-gold-soft transition rounded-sm"
        >
          Conoce la academia →
        </a>
      </div>
    </section>
  );
}
