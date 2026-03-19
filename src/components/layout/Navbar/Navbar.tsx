'use client'

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MouseEvent, useEffect, useRef, useState } from "react";
import { RxHamburgerMenu } from "react-icons/rx";
import { HamburgerNavbar } from "../HamburgerNavbar/HamburgerNavbar";
import { animateNavbar } from "./animations/navbarAnimations";
import "./_navbar.scss";

export default function Navbar() {
    const pathname = usePathname()
    const navbarRef = useRef<HTMLElement>(null)
    const [isMobile, setIsMobile] = useState(false)
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    useEffect(() => {
        const handleResize = () => {
            const mobile = window.innerWidth <= 768
            setIsMobile(mobile)

            if (!mobile) {
                setIsMenuOpen(false)
            }
        }

        handleResize()
        window.addEventListener('resize', handleResize)

        return () => {
            window.removeEventListener('resize', handleResize)
        }
    }, [])

    const closeMobileMenu = () => {
        if (isMobile) {
            setIsMenuOpen(false)
        }
    }

    const scrollSection = (sectionId: string) => {
        const section = document.getElementById(sectionId)
        if (!section) {
            return
        }

        const isMobileViewport = window.innerWidth <= 768

        section.scrollIntoView({
            behavior: 'smooth',
            block: isMobileViewport ? 'start' : 'center',
        })

        if (sectionId === 'projects') {
            section.scrollIntoView({
                behavior: 'smooth',
                block: 'start',
            })
        }

        window.history.replaceState(null, '', `/#${sectionId}`)
    }

    const handleBrandClick = (event: MouseEvent<HTMLAnchorElement>) => {
        event.preventDefault()
        closeMobileMenu()
        window.scrollTo({ top: 0, behavior: 'smooth' })
        window.history.replaceState(null, '', '/')
    }

    const handleSectionNavigation = (event: MouseEvent<HTMLAnchorElement>, sectionId: string) => {
        closeMobileMenu()

        if (pathname === '/') {
            event.preventDefault()
            scrollSection(sectionId)
        }
    }

    useEffect(() => {
        const hashSection = window.location.hash.replace('#', '')
        if (!hashSection) {
            return
        }

        // Wait a frame so the destination section is mounted before scrolling.
        requestAnimationFrame(() => {
            scrollSection(hashSection)
        })
    }, [pathname])

    useEffect(() => {
        if (!navbarRef.current) return

        return animateNavbar(navbarRef.current)
    }, [isMobile])
    return (
        <nav className="navbar">
            <Link href="/" className="navbarBrand" onClick={handleBrandClick}>Dra. Brenda Ramirez</Link>
            {isMobile ? (
                <>
                    <button
                        type="button"
                        className="hamburgerButton"
                        data-navbar-anim="hamburger"
                        aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
                        aria-expanded={isMenuOpen}
                        aria-controls="mobile-navigation"
                        onClick={() => setIsMenuOpen((prev) => !prev)}
                    >
                        <RxHamburgerMenu size={26} />
                    </button>

                    <HamburgerNavbar
                        id="mobile-navigation"
                        isOpen={isMenuOpen}
                        onSectionClick={handleSectionNavigation}
                    />
                </>
            ) : (
                <div className="navbarLinks">
                    <Link href="#treatments" className="navbarLink" onClick={(event) => handleSectionNavigation(event, 'treatments')}>Tratamientos</Link>
                    <Link href="#results" className="navbarLink" onClick={(event) => handleSectionNavigation(event, 'results')}>Resultados</Link>
                    <Link href="#about" className="navbarLink" onClick={(event) => handleSectionNavigation(event, 'about')}>Sobre mí</Link>
                    <Link href="#testimonials" className="navbarLink" onClick={(event) => handleSectionNavigation(event, 'testimonials')}>Testimonios</Link>
                    <Link href="#contact" className="navbarLink" onClick={(event) => handleSectionNavigation(event, 'contact')}>Contacto</Link>
                </div>
            )}
        </nav>
    )
}
