import Image from "next/image";

const campos = [
  { label: "Trayectoria", valor: "Músico y baterista desde el año 2000." },
  { label: "Formación", valor: "Estudió en el Conservatorio Triarte de Concepción y se especializó con profesores independientes, como Giovanni Astete Ardisonni (baterista de Tercer Día, rock progresivo) y Quintino Cinalli (baterista de Fito Páez) — y en la escuela de la vida." },
  { label: "Metodología", valor: "Una metodología de enseñanza musical integral, participativa y progresiva, que combina los principios del método Orff-Schulwerk, la teoría musical y la práctica instrumental. Se aprende a través de la experiencia, la exploración sonora, el movimiento, la creatividad y el trabajo colectivo." },
  { label: "Filosofía de enseñanza", valor: "Creemos que todas las personas tienen la capacidad de desarrollar habilidades musicales cuando cuentan con orientación, motivación y espacios adecuados para aprender." },
];

export default function Profesor() {
  return (
    <section className="bg-bg-panel py-24 md:py-28 px-[5%]">
      <div className="max-w-[1152px] mx-auto grid md:grid-cols-[0.9fr_1.1fr] gap-14 md:gap-24 items-center">
        <div className="relative w-full max-w-[440px] mx-auto md:mx-0 pr-6 pb-6">
          {/* Marco dorado desplazado detrás de la foto */}
          <div aria-hidden="true" className="absolute top-6 left-6 right-0 bottom-0 border-2 border-gold" />
          <div className="relative aspect-[4/5]">
            {/* Reemplazar /public/profesor.jpg por una foto profesional de Carlos (hoy es una foto provisoria de la sala) */}
            <Image src="/profesor.jpg" alt="Set de batería de la academia" fill sizes="(min-width: 768px) 40vw, 90vw" className="object-cover" />
          </div>
        </div>
        <div>
        <p className="text-[0.72rem] tracking-[0.24em] uppercase text-gold font-semibold mb-4">
          Quién está detrás de la academia
        </p>
        <h2 className="font-brush text-white text-[clamp(3rem,6.5vw,4.75rem)] leading-[0.95] mb-8 -rotate-1 origin-left">
          Carlos Carrillo
        </h2>
        {campos.map((c) => (
          <div key={c.label} className="mb-[18px] pb-[18px] border-b border-line last:mb-0">
            <b className="block text-[0.72rem] tracking-[0.1em] uppercase text-gold mb-1">
              {c.label}
            </b>
            <span className="text-muted text-[0.95rem] leading-relaxed">{c.valor}</span>
          </div>
        ))}
        </div>
      </div>
    </section>
  );
}
