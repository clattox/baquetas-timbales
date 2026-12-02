import { MessageCircle } from "lucide-react";

export default function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/56940512272?text=Hola%2C%20quiero%20saber%20más%20sobre%20las%20clases"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex items-center justify-center gap-2.5 w-12 h-12 sm:w-auto sm:h-14 sm:pl-4 sm:pr-5 rounded-full bg-gold/95 text-bg font-semibold text-[15px] shadow-lg hover:scale-105 transition-transform"
    >
      <MessageCircle size={26} fill="currentColor" strokeWidth={1.5} />
      <span className="hidden sm:inline">Escríbenos</span>
    </a>
  );
}
