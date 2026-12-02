import Image from "next/image";

export default function Comunidad() {
  return (
    <section id="academia" className="relative h-[540px] md:h-[600px] overflow-hidden">
      {/* Reemplazar /public/comunidad.jpg por foto grupal real de alumnos y profesores */}
      <Image
        src="/comunidad.jpg"
        alt="Alumnos y profesores de Baquetas & Timbales en escenario"
        fill
        sizes="100vw"
        className="object-cover"
        style={{ objectPosition: "50% 60%" }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-bg/95 via-bg/70 via-35% to-transparent to-65%" />

      <div className="absolute left-[5%] right-[5%] bottom-10 md:bottom-14 flex flex-col md:flex-row md:items-end md:justify-between gap-6 md:gap-16">
        <div className="max-w-[700px]">
          <p className="text-[0.72rem] tracking-[0.24em] uppercase text-gold font-semibold mb-3.5">
            Más que clases
          </p>
          <h2 className="font-display uppercase leading-[1.05] text-[clamp(1.6rem,3.6vw,2.6rem)]">
            Somos una comunidad que toca, aprende y crece juntos.
          </h2>
        </div>
        <p className="max-w-[320px] text-[0.95rem] leading-relaxed text-white/80">
          Fundada por Carlos el 4 de octubre de 2010 en Curanilahue. {/* TODO: completar con historia real cuando Carlos la envíe */}
        </p>
      </div>
    </section>
  );
}
