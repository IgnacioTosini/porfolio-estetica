import type { Metadata } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import Navbar from "../components/layout/Navbar/Navbar";
import Footer from "../components/layout/Footer/Footer";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700", "800"],
});

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Dra. Brenda Ramírez - Medicina Estética en Mar del Plata",
  description: "Portafolio de la Dra. Brenda Ramírez, especialista en medicina estética en Mar del Plata. Descubre sus tratamientos, proyectos y habilidades en el campo de la estética facial y corporal.",
  keywords: [
    "Dra. Brenda Ramírez",
    "Medicina Estética",
    "Mar del Plata",
    "Tratamientos Estéticos",
    "Estética Facial",
    "Estética Corporal",
    "Portafolio Médico",
    "Especialista en Estética",
    "Proyectos Médicos",
    "Habilidades en Medicina Estética"
  ],
  icons: {
    icon: "/logoBrendaRamirez.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${montserrat.variable} ${cormorantGaramond.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
