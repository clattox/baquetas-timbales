import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-bg pt-12 px-[5%] border-t border-line text-[0.82rem] text-muted">
      <div className="flex flex-wrap gap-8 justify-between items-start">
      <div>
        {/* logo completo con texto, provisto por Carlos (logoBT.png) */}
        <Image src="/logo-completo.png" alt="Baquetas y Timbales — Escuela de Talentos" width={220} height={220} className="h-[70px] w-auto" />
      </div>

      <div>
        <b className="block text-white text-[0.72rem] tracking-[0.1em] uppercase mb-2.5">Menú</b>
        <a href="#academia" className="block opacity-80 hover:opacity-100 hover:text-gold mb-1.5">La academia</a>
        <a href="#clases" className="block opacity-80 hover:opacity-100 hover:text-gold mb-1.5">Clases</a>
        <a href="#experiencias" className="block opacity-80 hover:opacity-100 hover:text-gold mb-1.5">Galería</a>
        <a href="#contacto" className="block opacity-80 hover:opacity-100 hover:text-gold mb-1.5">Contacto</a>
      </div>

      <div>
        <b className="block text-white text-[0.72rem] tracking-[0.1em] uppercase mb-2.5">Síguenos</b>
        <a href="https://www.instagram.com/escueladetalentos_bt/" target="_blank" rel="noopener noreferrer" className="block opacity-80 hover:opacity-100 hover:text-gold mb-1.5">Instagram</a>
        <a href="https://wa.me/56940512272" target="_blank" rel="noopener noreferrer" className="block opacity-80 hover:opacity-100 hover:text-gold mb-1.5">WhatsApp</a>
        <a href="https://www.facebook.com/profile.php?id=100063458381484" target="_blank" rel="noopener noreferrer" className="block opacity-80 hover:opacity-100 hover:text-gold mb-1.5">Facebook</a>
      </div>

      <div>
        <b className="block text-white text-[0.72rem] tracking-[0.1em] uppercase mb-2.5">Toca tu ritmo</b>
        <span className="font-brush normal-case text-gold text-[1.3rem]">Vive la música.</span>
      </div>
      </div>

      <div className="mt-10 py-5 pr-16 sm:pr-44 border-t border-line flex flex-wrap gap-x-6 gap-y-2 justify-between text-[0.72rem] opacity-80">
        <span>
          © {new Date().getFullYear()} Baquetas &amp; Timbales — Escuela de Talentos{" · "}
          <Link href="/privacidad" className="hover:text-gold hover:underline">
            Política de privacidad
          </Link>
        </span>
        <span>
          Desarrollo web:{" "}
          <a
            href="https://claunet.cl"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gold hover:underline"
          >
            ClauNet
          </a>
        </span>
      </div>
    </footer>
  );
}
