import Image from "next/image";

export default function Comunidad() {
  return (
    <section id="academia" className="grid md:grid-cols-2">
      <div className="relative aspect-square">
        {/* Reemplazar /public/comunidad.jpg por foto grupal real de alumnos y profesores */}
        <Image
          src="/comunidad.jpg"
          alt="Alumnos y profesores de Baquetas & Timbales en escenario"
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-col justify-center px-10 py-20 md:px-16 bg-bg-panel">
        <p className="text-[0.72rem] tracking-[0.24em] uppercase text-gold font-semibold mb-4">
          Más que clases
        </p>
        <h2 className="font-display uppercase leading-tight text-[clamp(1.9rem,3.4vw,2.6rem)] mb-5">
          Somos una comunidad que toca, aprende y crece juntos.
        </h2>
        <p className="text-muted leading-relaxed max-w-[400px] mb-6">
          Fundada por Carlos el 4 de octubre de 2010 en Curanilahue. {/* TODO: completar con historia real cuando Carlos la envíe */}
        </p>
        <a
          href="#"
          className="inline-flex w-fit items-center gap-2 px-8 py-4 text-[0.78rem] tracking-[0.08em] uppercase font-semibold border border-white/30 hover:border-gold hover:text-gold transition rounded-sm"
        >
          Nuestra historia →
        </a>
      </div>
    </section>
  );
}
