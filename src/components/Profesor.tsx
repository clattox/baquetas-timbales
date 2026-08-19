import Image from "next/image";

const campos = [
  { label: "Trayectoria", valor: "Pendiente — a la espera del material que envíe Carlos." },
  { label: "Formación", valor: "Pendiente." },
  { label: "Metodología", valor: "Pendiente." },
  { label: "Filosofía de enseñanza", valor: "Pendiente." },
];

export default function Profesor() {
  return (
    <section className="grid md:grid-cols-[0.9fr_1.1fr] bg-bg-panel">
      <div className="relative aspect-[4/5]">
        {/* Reemplazar /public/profesor.jpg por una foto profesional de Carlos */}
        <Image src="/profesor.jpg" alt="Carlos, profesor de Baquetas & Timbales" fill sizes="100vw" className="object-cover" />
      </div>
      <div className="flex flex-col justify-center px-10 py-20 md:px-16">
        <p className="text-[0.72rem] tracking-[0.24em] uppercase text-gold font-semibold mb-4">
          Quién está detrás de la academia
        </p>
        <h2 className="font-display uppercase text-[clamp(1.7rem,3.2vw,2.4rem)] mb-6">
          Carlos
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
