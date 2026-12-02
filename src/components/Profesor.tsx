import Image from "next/image";

const campos = [
  { label: "Trayectoria", valor: "Músico y baterista desde el año 2000." },
  { label: "Formación", valor: "Estudió en el Conservatorio Triarte de Concepción y se especializó con profesores independientes, como Giovanni Astete Ardisonni (baterista de Tercer Día, rock progresivo) y Quintino Cinalli (baterista de Fito Páez) — y en la escuela de la vida." },
  { label: "Metodología", valor: "Una metodología de enseñanza musical integral, participativa y progresiva, que combina los principios del método Orff-Schulwerk, la teoría musical y la práctica instrumental. Se aprende a través de la experiencia, la exploración sonora, el movimiento, la creatividad y el trabajo colectivo." },
  { label: "Filosofía de enseñanza", valor: "Creemos que todas las personas tienen la capacidad de desarrollar habilidades musicales cuando cuentan con orientación, motivación y espacios adecuados para aprender." },
];

export default function Profesor() {
  return (
    <section className="grid md:grid-cols-[0.9fr_1.1fr] bg-bg-panel">
      <div className="relative aspect-[4/5]">
        {/* Reemplazar /public/profesor.jpg por una foto profesional de Carlos */}
        <Image src="/profesor.jpg" alt="Carlos, profesor de Baquetas & Timbales" fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover" />
      </div>
      <div className="flex flex-col justify-center px-10 py-20 md:px-16">
        <p className="text-[0.72rem] tracking-[0.24em] uppercase text-gold font-semibold mb-4">
          Quién está detrás de la academia
        </p>
        <h2 className="font-display uppercase text-[clamp(1.7rem,3.2vw,2.4rem)] mb-6">
          Carlos Carrilo
        </h2>
        {campos.map((c) => (
          <div key={c.label} className="mb-4 pb-4 border-b border-line">
            <b className="block text-[0.72rem] tracking-[0.1em] uppercase text-gold mb-1">
              {c.label}
            </b>
            <span className="text-muted text-[0.9rem]">{c.valor}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
