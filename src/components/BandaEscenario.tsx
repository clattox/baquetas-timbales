import Image from "next/image";

/** Banda de ancho completo: da respiro antes de la galería. */
export default function BandaEscenario() {
  return (
    <section className="relative h-[340px] md:h-[460px] overflow-hidden">
      <Image
        src="/exp-06.jpg"
        alt="Batería en una presentación de la academia en Arauco, con el logo de la escuela al fondo"
        fill
        sizes="100vw"
        className="object-cover"
        style={{ objectPosition: "50% 55%" }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-bg/85 to-transparent to-55%" />
      <p className="absolute left-[5%] bottom-8 md:bottom-10 font-brush text-gold text-[1.9rem] md:text-[2.25rem]">
        Presentación en Arauco
      </p>
    </section>
  );
}
