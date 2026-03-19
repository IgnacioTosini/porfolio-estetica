"use client";

import { useRef } from "react";
/* import { useGSAP } from "@gsap/react";
 */import Image from "next/image";
/* import { animateAboutSection } from "./animations/about";*/
import { Title } from "@/components/ui/Title/Title";
import './_about.scss';

export default function About() {
  const aboutRef = useRef<HTMLDivElement | null>(null);

/*   useGSAP(
    () => {
      if (!aboutRef.current) return;
      return animateAboutSection(aboutRef.current);
    },
    { scope: aboutRef }
  ); */

  return (
    <div ref={aboutRef} className="aboutSection" id="about">
      <div className="aboutSectionContent">
        <Image
          src={'/heroImageFake.jpg'}
          alt="Imagen de Brenda Ramirez"
          width={500}
          height={500}
        />

        <div className="aboutSectionText">
          <Title  text="Sobre mí" subTitle="Profesionalismo y calidez"/>

          <p>Soy médica especializada en medicina estética con años de experiencia en tratamientos faciales mínimamente invasivos. Mi prioridad es escucharte, entender tus objetivos y diseñar un plan personalizado.</p>

          <p>Trabajo con las técnicas más avanzadas y productos de primera calidad para garantizar resultados seguros, naturales y duraderos. Cada consulta es un espacio de confianza donde tu bienestar está primero.</p>
              <ul className="aboutSectionHighlights">
                <li className="highlight">+50 pacientes</li>
                <li className="highlight">Certificaciones internacionales</li>
                <li className="highlight">Atención personalizada</li>
              </ul>
        </div>
      </div>
    </div>
  )
}
