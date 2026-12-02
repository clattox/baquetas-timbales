import Image from "next/image";

const areas = [
  { titulo: "Técnica", texto: "Control, precisión y coordinación.", img: "/proceso-02.jpg" },
  { titulo: "Lectura", texto: "Interpretación y lenguaje musical.", img: "/proceso-01.jpg" },
  { titulo: "Ritmo", texto: "Rudimentos, grooves y repertorio.", img: "/exp-01.jpg" },
  { titulo: "Ensamble", texto: "Trabajo en grupo y puesta en escena.", img: "/exp-04.jpg" },
];

export default function Trabajamos() {
  return (
    <section id="clases" className="bg-bg-panel py-24 px-[5%] grid md:grid-cols-[0.8fr_1.6fr] gap-14 items-center">
      <div>
        <p className="text-[0.72rem] tracking-[0.24em] uppercase text-gold font-semibold mb-2">
          ¿Qué trabajamos?
        </p>
        <h2 className="font-display uppercase text-[clamp(1.9rem,3.6vw,2.6rem)] mb-4">
          Técnica, música y expresión
        </h2>
        <p className="text-muted leading-relaxed mb-6">
          {/* TODO: reemplazar con el contenido real que confirme Carlos */}
          Clases enfocadas en desarrollar habilidades musicales, disciplina y
          creatividad.
        </p>
        <a
          href="https://wa.me/56940512272?text=Hola%2C%20quiero%20saber%20m%C3%A1s%20sobre%20las%20clases"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-fit items-center gap-2 px-8 py-4 text-[0.78rem] tracking-[0.08em] uppercase font-semibold border border-white/30 hover:border-gold hover:text-gold transition rounded-sm"
        >
          Consultar por clases →
        </a>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {areas.map((a) => (
          <div key={a.titulo} className="group">
            <div className="relative aspect-square border border-line mb-3 overflow-hidden">
              <Image
                src={a.img}
                alt={a.titulo}
                fill
                sizes="(min-width: 768px) 20vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
            <h4 className="text-[0.82rem] tracking-wide uppercase font-semibold mb-1 transition-colors duration-300 group-hover:text-gold">
              {a.titulo}
            </h4>
            <p className="text-muted text-[0.8rem] leading-relaxed">{a.texto}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
