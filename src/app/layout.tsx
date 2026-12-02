import type { Metadata } from "next";
import { Archivo_Black, Caveat, Work_Sans } from "next/font/google";
import "./globals.css";

const archivoBlack = Archivo_Black({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-archivo-black",
});

const caveat = Caveat({
  weight: "600",
  subsets: ["latin"],
  variable: "--font-caveat",
});

const workSans = Work_Sans({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-work-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.baquetasytimbales.cl"),
  title: "Baquetas & Timbales — Escuela de Talentos",
  description:
    "Escuela de Talentos Baquetas & Timbales — formación musical en batería, teclado, guitarra y canto en Cañete y Curanilahue, desde 2010.",
  openGraph: {
    title: "Baquetas & Timbales — Escuela de Talentos",
    description:
      "Formación musical en batería, teclado, guitarra y canto en Cañete y Curanilahue, desde 2010.",
    siteName: "Baquetas & Timbales",
    locale: "es_CL",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es"
      className={`${archivoBlack.variable} ${caveat.variable} ${workSans.variable}`}
    >
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
