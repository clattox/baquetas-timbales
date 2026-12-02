import Image from "next/image";

const areas = [
  { titulo: "Técnica", texto: "Control, precisión y coordinación.", img: "/exp-03.jpg", pos: "50% 50%" },
  { titulo: "Lectura", texto: "Interpretación y lenguaje musical.", img: "/exp-02.jpg", pos: "50% 50%" },
  { titulo: "Ritmo", texto: "Rudimentos, grooves y repertorio.", img: "/exp-01.jpg", pos: "50% 50%" },
  { titulo: "Ensamble", texto: "Trabajo en grupo y puesta en escena.", img: "/exp-04.jpg", pos: "62% 50%" },
];

export default function Trabajamos() {
  return (
    <section id="clases" className="bg-bg-panel py-24 md:py-28 px-[5%]">
      <div className="max-w-[1152px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 md:gap-12 mb-12 md:mb-14">
          <div className="max-w-[620px]">
            <p className="text-[0.72rem] tracking-[0.24em] uppercase text-gold font-semibold mb-2">
              ¿Qué trabajamos?
            </p>
            <h2 className="font-display uppercase text-[clamp(1.9rem,3.6vw,2.6rem)] leading-[1.1] mb-4">
              Técnica, música y expresión
            </h2>
            <p className="text-muted leading-relaxed">
              {/* TODO: reemplazar con el contenido real que confirme Carlos */}
              Clases enfocadas en desarrollar habilidades musicales, disciplina y
              creatividad.
            </p>
          </div>
          <a
            href="https://wa.me/56940512272?text=Hola%2C%20quiero%20saber%20m%C3%A1s%20sobre%20las%20clases"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit shrink-0 items-center gap-2 px-8 py-4 text-[0.78rem] tracking-[0.08em] uppercase font-semibold border border-white/30 hover:border-gold hover:text-gold transition rounded-sm"
          >
            Consultar por clases →
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {areas.map((a) => (
            <div key={a.titulo} className="group">
              <div className="relative aspect-[4/5] border border-line mb-4 overflow-hidden">
                <Image
                  src={a.img}
                  alt={a.titulo}
                  fill
                  sizes="(min-width: 768px) 25vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  style={{ objectPosition: a.pos }}
                />
              </div>
              <h4 className="text-[0.82rem] tracking-wide uppercase font-semibold mb-1.5 transition-colors duration-300 group-hover:text-gold">
                {a.titulo}
              </h4>
              <p className="text-muted text-[0.88rem] leading-relaxed">{a.texto}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
