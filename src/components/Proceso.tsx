import Image from "next/image";
import UnderlineDraw from "./UnderlineDraw";

const pasos = [
  { num: "01", titulo: "Descubre", texto: "Los primeros ritmos, la curiosidad y la pasión.", img: "/proceso-01.jpg" },
  { num: "02", titulo: "Aprende", texto: "Técnica, lectura, coordinación y práctica.", img: "/proceso-02.jpg" },
  { num: "03", titulo: "Crece", texto: "Desarrollo musical, confianza y trabajo en conjunto.", img: "/proceso-03.jpg" },
  { num: "04", titulo: "Preséntate", texto: "La experiencia de tocar en vivo.", img: "/proceso-04.jpg" },
];

export default function Proceso() {
  return (
    <section id="proceso" className="py-28 px-[5%] text-center">
      <p className="text-[0.72rem] tracking-[0.24em] uppercase text-gold font-semibold mb-2">
        De la primera baqueta...
      </p>
      <h2 className="font-display uppercase text-[clamp(2rem,4.6vw,3.2rem)] mb-16">
        ... al{" "}
        <span className="font-brush normal-case text-gold text-[1.15em]">
          <UnderlineDraw trigger="view">escenario</UnderlineDraw>
        </span>
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-5 text-left">
        {pasos.map((p) => (
          <div key={p.num} className="group">
            <div className="relative aspect-[3/4] mb-4 overflow-hidden">
              <Image
                src={p.img}
                alt={p.titulo}
                fill
                sizes="(min-width: 768px) 25vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <span className="absolute bottom-0 left-0 h-[3px] w-0 bg-gold transition-all duration-500 group-hover:w-full" />
              <span className="absolute top-3 left-3 z-10 w-11 h-11 rounded-full bg-bg border-2 border-gold text-gold flex items-center justify-center font-display text-sm transition-colors duration-300 group-hover:bg-gold group-hover:text-bg">
                {p.num}
              </span>
            </div>
            <h3 className="font-display uppercase text-base mb-2">{p.titulo}</h3>
            <p className="text-muted text-sm leading-relaxed">{p.texto}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
