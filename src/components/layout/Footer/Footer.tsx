import { FaMapMarkerAlt } from 'react-icons/fa';
import { IoLogoInstagram } from 'react-icons/io';
import './_footer.scss';

export default function Footer() {
  return (
    <footer className="footer">
      <div className='footerContent'>
        <div className='footerContentInfo'>
          <h1>Dra. Brenda Ramírez</h1>
          <p><FaMapMarkerAlt /> Bartolomé Mitre 3680, Mar del Plata, Buenos Aires</p>
        </div>

        <div className='footerContentInfoLinks'>
          <a href="https://www.instagram.com/dra_brendaramirez/" target="_blank" rel="noopener noreferrer" className='instagramLink'>
            <IoLogoInstagram />
            Instagram
          </a>
        </div>
      </div>
      <div className='footerContentFooter'>
        <p>© {new Date().getFullYear()} Dra. Brenda Ramírez. Todos los derechos reservados.</p>
        <p>Diseñado por Ignacio Tosini </p>
      </div>
    </footer>
  )
}
