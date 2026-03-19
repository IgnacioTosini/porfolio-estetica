import { WhatsappButton } from '@/components/ui/WhatsappButton/WhatsappButton';
import './_contact.scss';

export const Contact = () => {
    return (
        <div className='contact' id='contact'>
            <h2 className='contactTitle'>Agendá tu consulta hoy</h2>
            <p className='contactText'>Damos el primer paso juntas. Escribime por WhatsApp y te asesoro de forma personalizada sobre el tratamiento ideal para vos.</p>
            <WhatsappButton />
        </div>
    )
}
