import { MessageCircle } from "lucide-react";

export default function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/56940512272?text=Hola%2C%20quiero%20saber%20más%20sobre%20las%20clases"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 h-14 pl-4 pr-5 rounded-full bg-gold text-bg font-semibold text-[15px] shadow-lg hover:scale-105 transition-transform"
    >
      <MessageCircle size={26} fill="currentColor" strokeWidth={1.5} />
      <span>Escríbenos</span>
    </a>
  );
}
