"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const fotos = [
  { src: "/exp-01.jpg", alt: "Alumno tocando batería" },
  { src: "/exp-02.jpg", alt: "Concierto en Chilco" },
  { src: "/exp-03.jpg", alt: "Ensayo grupal" },
  { src: "/exp-04.jpg", alt: "Gala de Talentos" },
  { src: "/exp-05.jpg", alt: "Alumno tocando guitarra" },
  { src: "/exp-06.jpg", alt: "Presentación en Arauco" },
];

export default function Experiencias() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    if (!selectedImage) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSelectedImage(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedImage]);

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
          href="https://www.instagram.com/escueladetalentos_bt/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-8 py-4 text-[0.78rem] tracking-[0.08em] uppercase font-semibold border border-white/30 hover:border-gold hover:text-gold transition rounded-sm"
        >
          Más en Instagram →
        </a>
      </div>

      <div className="marquee-hover px-[5%] pb-3">
        <div className="overflow-x-auto">
          <div className="flex w-max animate-marquee">
            {[fotos, fotos].map((set, setIndex) => (
              <div key={setIndex} className="flex gap-3.5 pr-3.5">
                {set.map((f, i) => (
                  <div
                    key={`${f.src}-${setIndex}-${i}`}
                    onClick={() => setSelectedImage(f.src)}
                    className={`relative flex-shrink-0 w-[300px] h-[380px] border border-line cursor-pointer ${
                      i % 2 === 1 ? "self-end h-[320px]" : ""
                    }`}
                  >
                    <Image src={f.src} alt={f.alt} fill sizes="300px" className="object-cover" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {selectedImage && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center"
          onClick={() => setSelectedImage(null)}
        >
          <button
            aria-label="Cerrar"
            className="absolute top-5 right-5 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-black/60 text-white text-2xl leading-none hover:bg-black/80 transition"
            onClick={() => setSelectedImage(null)}
          >
            ×
          </button>
          <img
            src={selectedImage}
            alt="Foto ampliada"
            className="max-h-[90vh] max-w-[90vw] object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}