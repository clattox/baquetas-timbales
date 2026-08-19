import Image from "next/image";

const fotos = [
  { src: "/exp-01.jpg", alt: "Alumno tocando batería" },
  { src: "/exp-02.jpg", alt: "Concierto en Chilco" },
  { src: "/exp-03.jpg", alt: "Ensayo grupal" },
  { src: "/exp-04.jpg", alt: "Gala de Talentos" },
  { src: "/exp-05.jpg", alt: "Alumno tocando teclado" },
  { src: "/exp-06.jpg", alt: "Drums Fest Cañete" },
];

export default function Experiencias() {
  return (
    <section id="experiencias" className="py-24">
      <div className="px-[5%] mb-11 flex justify-between items-end flex-wrap gap-5">
        <div>
          <p className="text-[0.72rem] tracking-[0.24em] uppercase text-gold font-semibold mb-2">
            Experiencias que nos inspiran
          </p>
          <h2 className="font-display uppercase text-[clamp(1.7rem,3.2vw,2.3rem)]">
            Alumnos, ensayos y escenarios
          </h2>
        </div>
        <a
          href="#"
          className="inline-flex items-center gap-2 px-8 py-4 text-[0.78rem] tracking-[0.08em] uppercase font-semibold border border-white/30 hover:border-gold hover:text-gold transition rounded-sm"
        >
          Ver galería completa →
        </a>
      </div>

      <div className="flex gap-3.5 overflow-x-auto px-[5%] pb-3">
        {fotos.map((f, i) => (
          <div
            key={f.src}
            className={`relative flex-shrink-0 w-[300px] h-[380px] border border-line ${
              i % 2 === 1 ? "self-end h-[320px]" : ""
            }`}
          >
            <Image src={f.src} alt={f.alt} fill sizes="100vw" className="object-cover" />
          </div>
        ))}
      </div>
    </section>
  );
}
