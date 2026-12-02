import Image from "next/image";

export default function CtaFinal() {
  return (
    <section id="contacto" className="relative py-36 px-[5%] text-center overflow-hidden">
      <div className="absolute inset-0">
        {/* Foto grupal de la comunidad ("Sé parte"); reemplazar por una foto propia del cierre cuando haya una */}
        <Image src="/comunidad.jpg" alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-bg/78" />
      </div>
      <div className="relative z-10 max-w-[700px] mx-auto">
        <h2 className="font-display uppercase leading-tight text-[clamp(1.8rem,4.4vw,3rem)]">
          Aquí no solo aprendes a tocar.
          <span className="block font-brush normal-case text-gold text-[1.3em] mt-1.5">
            Aprendes a vivir la música.
          </span>
        </h2>
        <a
          href="https://wa.me/56940512272?text=Hola%2C%20quiero%20saber%20más%20sobre%20las%20clases"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 mt-9 px-8 py-4 text-[0.78rem] tracking-[0.08em] uppercase font-semibold bg-gold text-bg border border-gold hover:bg-gold-soft transition rounded-sm"
        >
          Sé parte →
        </a>
      </div>
    </section>
  );
}
