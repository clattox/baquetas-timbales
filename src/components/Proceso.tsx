import Image from "next/image";
import UnderlineDraw from "./UnderlineDraw";

const pasos = [
  { num: "01", titulo: "Descubre", texto: "Los primeros ritmos, la curiosidad y la pasión.", img: "/proceso-descubre.jpg" },
  { num: "02", titulo: "Aprende", texto: "Técnica, lectura, coordinación y práctica.", img: "/proceso-aprende.jpg" },
  { num: "03", titulo: "Crece", texto: "Desarrollo musical, confianza y trabajo en conjunto.", img: "/proceso-crece.jpg" },
  { num: "04", titulo: "Preséntate", texto: "La experiencia de tocar en vivo.", img: "/proceso-presentate.jpg" },
];

export default function Proceso() {
  return (
    <section id="proceso" className="py-28 px-[5%] text-center">
      <p className="text-[0.72rem] tracking-[0.24em] uppercase text-gold font-semibold mb-2">
        De la primera baqueta...
      </p>
      <h2 className="font-display uppercase text-[clamp(2rem,4.6vw,3rem)] mb-16 md:mb-[72px]">
        ... al{" "}
        <span className="font-brush normal-case text-gold text-[1.15em]">
          <UnderlineDraw trigger="view">escenario</UnderlineDraw>
        </span>
      </h2>

      <div className="relative max-w-[1152px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-5 text-left">
        {/* Línea punteada que une los cuatro pasos (solo escritorio) */}
        <div
          aria-hidden="true"
          className="hidden md:block absolute top-[22px] left-[22px] w-[calc(75%+15px)] border-t border-dashed border-gold/55"
        />

        {pasos.map((p, i) => {
          const ultimo = i === pasos.length - 1;
          const escalonado = i % 2 === 1;
          return (
            <div key={p.num} className="group flex flex-col">
              <span
                className={`relative z-10 w-11 h-11 rounded-full border-2 border-gold flex items-center justify-center font-display text-sm transition-colors duration-300 group-hover:bg-gold group-hover:text-bg ${
                  ultimo ? "bg-gold text-bg" : "bg-bg text-gold"
                }`}
              >
                {p.num}
              </span>
              <div
                className={`relative aspect-[3/4] overflow-hidden mb-4 mt-[18px] ${
                  escalonado ? "mt-[50px] md:mt-[74px]" : ""
                }`}
              >
                <Image
                  src={p.img}
                  alt={p.titulo}
                  fill
                  sizes="(min-width: 768px) 25vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span className="absolute bottom-0 left-0 h-[3px] w-0 bg-gold transition-all duration-500 group-hover:w-full" />
              </div>
              <h3 className="font-display uppercase text-base mb-2">{p.titulo}</h3>
              <p className="text-muted text-sm leading-relaxed">{p.texto}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
