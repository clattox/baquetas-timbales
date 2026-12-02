import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Política de privacidad — Baquetas & Timbales",
  description:
    "Cómo Baquetas & Timbales — Escuela de Talentos trata los datos personales de quienes visitan este sitio o la contactan.",
};

const WHATSAPP = "https://wa.me/56940512272";
const INSTAGRAM = "https://www.instagram.com/escueladetalentos_bt/";

const derechos = [
  ["Acceso", "saber si tratamos tus datos, cuáles, de dónde los obtuvimos y para qué."],
  ["Rectificación", "corregir datos inexactos, desactualizados o incompletos."],
  ["Supresión", "pedir que eliminemos tus datos cuando ya no sean necesarios o retires tu consentimiento."],
  ["Oposición", "oponerte a que usemos tus datos para ciertos fines."],
  ["Portabilidad", "recibir tus datos en un formato estructurado, cuando sea técnicamente posible."],
  ["Bloqueo", "pedir que se suspenda temporalmente el uso de tus datos mientras resolvemos una solicitud."],
];

function Seccion({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <section className="mt-12">
      <h2 className="text-[0.78rem] tracking-[0.2em] uppercase text-gold font-semibold mb-3">
        {titulo}
      </h2>
      <div className="text-muted leading-relaxed space-y-3">{children}</div>
    </section>
  );
}

export default function Privacidad() {
  return (
    <>
      <header className="px-[5%] py-5 border-b border-line">
        <Link href="/" className="inline-flex items-center gap-3" aria-label="Volver al inicio">
          <Image src="/logo-icono.png" alt="" width={87} height={54} sizes="90px" className="h-[44px] w-auto" />
          <span className="font-display text-[0.85rem] tracking-wide">BAQUETAS &amp; TIMBALES</span>
        </Link>
      </header>

      <main className="px-[5%] py-16 md:py-24">
        <article className="max-w-[760px] mx-auto">
          <p className="text-[0.72rem] tracking-[0.24em] uppercase text-gold font-semibold mb-3">
            Última actualización: 2 de diciembre de 2026
          </p>
          <h1 className="font-display uppercase text-[clamp(1.9rem,4.4vw,2.8rem)] leading-[1.1]">
            Política de privacidad
          </h1>
          <p className="mt-6 text-muted leading-relaxed">
            Esta política explica qué datos personales trata Baquetas &amp; Timbales — Escuela de
            Talentos a través de este sitio web y de los canales de contacto que ofrece, y cómo puedes
            ejercer tus derechos, conforme a la Ley N° 21.719 sobre protección de datos personales.
          </p>

          <Seccion titulo="Quién es el responsable">
            <p>
              El responsable del tratamiento es Carlos Carrillo Márquez, profesor a cargo de la Escuela de
              Talentos Baquetas &amp; Timbales, con domicilio en Huillinco s/n, Cañete, y sedes en Cañete y
              Curanilahue.
              {/* TODO: agregar el RUT del responsable cuando Carlos lo confirme */}
            </p>
            <p>
              Canal de contacto para consultas y solicitudes sobre tus datos:{" "}
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">
                WhatsApp +56 9 4051 2272
              </a>{" "}
              o mensaje directo en{" "}
              <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">
                Instagram @escueladetalentos_bt
              </a>
              , o por correo a{" "}
              <a href="mailto:carrillocarlos.madesan@gmail.com" className="text-gold hover:underline">
                carrillocarlos.madesan@gmail.com
              </a>
              .
            </p>
          </Seccion>

          <Seccion titulo="Qué datos trata este sitio">
            <p>
              Este sitio es informativo. <strong className="text-white/90 font-semibold">No tiene formularios,
              cuentas de usuario, publicidad ni herramientas de analítica, y no usa cookies ni almacena
              información en tu dispositivo.</strong> Por eso no te mostramos un banner de cookies.
            </p>
            <p>
              Como cualquier sitio web, los servidores donde está alojado pueden registrar datos técnicos
              de conexión (por ejemplo, la dirección IP, el navegador y la fecha y hora de la visita) para
              que la página funcione y se mantenga segura.
            </p>
          </Seccion>

          <Seccion titulo="Si nos escribes">
            <p>
              Si nos contactas por WhatsApp, Instagram o Facebook, tratamos los datos que tú nos entregas
              (por ejemplo, tu nombre, tu número de teléfono y el contenido de tu mensaje) para responder tu
              consulta y, si corresponde, gestionar tu inscripción en las clases. Esos canales pertenecen a
              terceros, que tratan tus datos según sus propias políticas de privacidad.
            </p>
            <p>
              Conservamos esos datos el tiempo necesario para atender tu consulta y la relación con la
              academia, y los eliminamos cuando lo solicites o ya no sean necesarios.
            </p>
          </Seccion>

          <Seccion titulo="Fotografías de alumnos">
            <p>
              El sitio muestra fotografías de actividades de la academia, en las que pueden aparecer
              alumnos, muchos de ellos niños y jóvenes. Se publican con el acuerdo de sus madres, padres o
              tutores. Si quieres que una imagen se retire, escríbenos por cualquiera de los canales de
              contacto y la retiraremos.
            </p>
          </Seccion>

          <Seccion titulo="Proveedores y transferencias internacionales">
            <p>
              Para operar el sitio usamos servicios de terceros: el alojamiento (Vercel) y el sistema de
              nombres de dominio (Cloudflare). Estos proveedores pueden tratar datos técnicos de conexión y
              hacerlo fuera de Chile. Las tipografías y las imágenes se sirven desde el propio sitio.
            </p>
            <p>
              Los enlaces a WhatsApp, Instagram y Facebook te llevan a sitios externos, que no controlamos.
            </p>
          </Seccion>

          <Seccion titulo="Seguridad">
            <p>
              El sitio se sirve por conexión cifrada (HTTPS) y aplica medidas de seguridad estándar para
              navegadores. Ninguna medida es infalible, pero trabajamos para proteger la información que
              tratamos.
            </p>
          </Seccion>

          <Seccion titulo="Tus derechos">
            <p>Puedes ejercer, de forma gratuita, los siguientes derechos sobre tus datos personales:</p>
            <ul className="space-y-2 mt-1">
              {derechos.map(([nombre, detalle]) => (
                <li key={nombre}>
                  <strong className="text-white/90 font-semibold">{nombre}:</strong> {detalle}
                </li>
              ))}
            </ul>
            <p>
              Para ejercerlos, escríbenos por los canales indicados arriba, identificándote y señalando qué
              derecho quieres ejercer. También puedes retirar tu consentimiento en cualquier momento, sin
              explicar el motivo.
            </p>
            <p>
              Si consideras que no atendimos bien tu solicitud, puedes presentar un reclamo ante la Agencia
              de Protección de Datos Personales.
            </p>
          </Seccion>

          <Seccion titulo="Decisiones automatizadas">
            <p>
              No tomamos decisiones automatizadas ni elaboramos perfiles sobre las personas que visitan este
              sitio.
            </p>
          </Seccion>

          <Seccion titulo="Cambios en esta política">
            <p>
              Si cambiamos esta política o el sitio comienza a usar cookies, analítica u otras
              herramientas, la actualizaremos y cambiaremos la fecha que aparece al inicio.
            </p>
          </Seccion>

          <div className="mt-16 pt-8 border-t border-line">
            <Link href="/" className="text-gold hover:underline text-[0.9rem]">
              ← Volver al inicio
            </Link>
          </div>
        </article>
      </main>
    </>
  );
}
