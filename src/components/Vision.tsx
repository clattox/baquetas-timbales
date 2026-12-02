import UnderlineDraw from "./UnderlineDraw";

export default function Vision() {
  return (
    <section className="py-28 md:py-32 px-[5%] bg-bg-panel border-y border-line text-center">
      <p className="text-[0.72rem] tracking-[0.24em] uppercase text-gold font-semibold mb-4">
        Nuestra visión
      </p>
      <blockquote className="max-w-[780px] mx-auto font-display leading-tight text-[clamp(1.3rem,2.8vw,2rem)] uppercase text-white">
        Transformar el futuro musical del país inspirando a las nuevas
        generaciones a través del{" "}
        <span className="text-gold">
          <UnderlineDraw trigger="view">arte.</UnderlineDraw>
        </span>
      </blockquote>
      <p className="max-w-[640px] mx-auto mt-12 text-muted leading-relaxed">
        Buscamos ser un referente evolutivo en la enseñanza de múltiples
        instrumentos, donde la trayectoria iniciada en 2010 se fusione con la
        innovación pedagógica para forjar a los grandes artistas del mañana,
        uniendo pasión, disciplina y talento.
      </p>
    </section>
  );
}
