import type { MouseEvent } from 'react';
import Link from 'next/link';
import './_hamburgerNavbar.scss';

type HamburgerNavbarProps = {
    id: string;
    isOpen: boolean;
    onSectionClick: (event: MouseEvent<HTMLAnchorElement>, sectionId: string) => void;
};

export const HamburgerNavbar = ({ id, isOpen, onSectionClick }: HamburgerNavbarProps) => {
    return (
        <div id={id} className={`hamburgerNavbar ${isOpen ? 'open' : ''}`}>
            <Link href="/#treatments" onClick={(event) => onSectionClick(event, 'treatments')}>Tratamientos</Link>
            <Link href="/#results" onClick={(event) => onSectionClick(event, 'results')}>Resultados</Link>
            <Link href="/#about" onClick={(event) => onSectionClick(event, 'about')}>Sobre mí</Link>
            <Link href="/#testimonials" onClick={(event) => onSectionClick(event, 'testimonials')}>Testimonios</Link>
            <Link href="/#contact" onClick={(event) => onSectionClick(event, 'contact')}>Contacto</Link>
        </div>
    )
}
