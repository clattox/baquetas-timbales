# Componentes Baquetas & Timbales — para copiar a tu proyecto Next.js

Estos archivos están pensados para copiarse directo dentro del proyecto que ya
creaste con `create-next-app` (con TypeScript, Tailwind y App Router).

## Cómo integrarlos

1. Copia `app/globals.css` y `app/layout.tsx` reemplazando los que ya tienes.
2. Copia `app/page.tsx` reemplazando el que ya tienes.
3. Copia la carpeta `components/` completa a la raíz de tu proyecto (junto a `app/`).
4. Copia `public/logo-icono.png` y `public/logo-completo.png` a tu carpeta `public/`.
5. Corre `npm run dev` y revisa `localhost:3000`.

## Imágenes ya agregadas (fotos reales que envió Carlos)

- `profesor.jpg`, `proceso-01.jpg` a `proceso-04.jpg`, `exp-01.jpg` a `exp-03.jpg`
  — tomadas de las fotos de la sala de práctica que Carlos compartió. Son
  selecciones provisionales mías, no necesariamente las que Carlos elegiría —
  vale la pena revisarlas con él antes de dar por definitiva la elección.

## Imágenes que aún faltan (placeholders)

Los siguientes componentes todavía esperan una imagen en `public/` que no
existe — mientras no la agregues, Next.js va a mostrar un error de imagen
rota en esas secciones:

- `hero.jpg` — foto de presentación en vivo real (concierto/escenario), pantalla completa (Hero.tsx). Ninguna de las fotos que mandó Carlos hasta ahora es de un concierto en vivo — son de la sala de práctica.
- `comunidad.jpg` — foto grupal de alumnos y profesores (Comunidad.tsx)
- `exp-04.jpg` a `exp-06.jpg` — más fotos para la galería (Experiencias.tsx), o borra esos bloques si prefieres una galería más corta
- `cta-final.jpg` — foto de batería/timbales o presentación (CtaFinal.tsx)

Apenas Carlos te mande el material, solo hay que poner los archivos con esos
nombres en `public/` (o cambiar el nombre en el componente si prefieres otro).

## Contenido pendiente (marcado con TODO en el código)

- `Comunidad.tsx` — historia real de la academia
- `Trabajamos.tsx` — descripción real de qué se enseña
- `Profesor.tsx` — trayectoria, formación, metodología y filosofía de Carlos

## Ya incorporado con contenido real

- Fecha de fundación (4 de octubre de 2010) — Hero y Comunidad
- Visión oficial de la academia — Vision.tsx
- Logo real de Carlos — Navbar.tsx y Footer.tsx
