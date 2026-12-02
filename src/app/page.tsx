import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Comunidad from "@/components/Comunidad";
import Vision from "@/components/Vision";
import Proceso from "@/components/Proceso";
import Trabajamos from "@/components/Trabajamos";
import BandaEscenario from "@/components/BandaEscenario";
import Experiencias from "@/components/Experiencias";
import Profesor from "@/components/Profesor";
import CtaFinal from "@/components/CtaFinal";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Comunidad />
      <Vision />
      <Proceso />
      <Trabajamos />
      <BandaEscenario />
      <Experiencias />
      <Profesor />
      <CtaFinal />
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
