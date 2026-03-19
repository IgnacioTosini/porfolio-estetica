import { IoLogoWhatsapp } from 'react-icons/io';
import './_whatsappButton.scss';

export const WhatsappButton = () => {
    return (
        <button className='whatsappButton'><IoLogoWhatsapp className='icon' /> Agendar cita por WhatsApp</button>
    )
}
