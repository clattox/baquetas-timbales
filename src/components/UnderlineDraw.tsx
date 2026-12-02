"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Subrayado "que se dibuja" bajo una palabra.
 * - trigger="load": se dibuja al cargar la página (hero).
 * - trigger="view": se dibuja cuando la palabra entra en pantalla.
 * Respeta prefers-reduced-motion (ver globals.css).
 */
export default function UnderlineDraw({
  children,
  trigger = "load",
}: {
  children: ReactNode;
  trigger?: "load" | "view";
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [play, setPlay] = useState(trigger === "load");

  useEffect(() => {
    if (trigger !== "view") return;
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPlay(true);
          io.disconnect();
        }
      },
      { threshold: 0.6 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [trigger]);

  return (
    <span ref={ref} className="underline-draw" data-play={play}>
      {children}
      <svg viewBox="0 0 200 12" aria-hidden="true" focusable="false">
        <path
          d="M2 8 C 30 2, 60 11, 100 6 S 170 3, 198 7"
          pathLength={1}
        />
      </svg>
    </span>
  );
}
