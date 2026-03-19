import Image from 'next/image';
import { WhatsappButton } from '@/components/ui/WhatsappButton/WhatsappButton';
import './_hero.scss';

export default function Hero() {
  return (
    <div className='hero'>
        <div className='heroContent'>
            <h1 className='heroTitle'>Dra. Brenda Ramírez . Mar del Plata</h1>
            <p className='heroSubtitle'>Medicina Estética en <span>Mar del Plata</span></p>
            <p className='heroDescription'>Realzamos tu belleza de forma natural y segura</p>
          <WhatsappButton />
        </div>
        <Image
            src="/heroImageFake.jpg"
            alt="Descripción de la imagen"
            width={500}
            height={500}
            loading="eager"
            className='heroImage'
        />
    </div>
  )
}
