import { Title } from '@/components/ui/Title/Title';
import { TreatmentCard } from '@/components/ui/Treatment/TreatmentCard/TreatmentCard';
import { BsStars } from 'react-icons/bs';
import { IoWaterSharp } from 'react-icons/io5';
import { CiHeart } from 'react-icons/ci';
import { IoIosLeaf } from 'react-icons/io';
import './_treatments.scss';

export const Treatments = () => {
    return (
        <div id='treatments' className='treatmentsSection'>
            <Title text={'Tratamientos'} subTitle='Realzá tu belleza natural' subTitle2='Cada tratamiento es personalizado para lograr resultados armónicos y naturales que potencien tu mejor versión.' />

            <div className='treatmentsGrid'>
                <TreatmentCard icon={<BsStars />} title={'Botox'} description={'Suavizá las líneas de expresión y lucí una piel más fresca y descansada, con resultados naturales.'} />
                <TreatmentCard icon={<IoWaterSharp />} title={'Ácido hialurónico'} description={'Recuperá volumen, hidratación y contorno facial para un look rejuvenecido y armónico.'} />
                <TreatmentCard icon={<CiHeart />} title={'PRP'} description={'Estimulá la regeneración natural de tu piel con plasma rico en plaquetas para una luminosidad única.'} />
                <TreatmentCard icon={<IoIosLeaf />} title={'Bioestimuladores'} description={'Activá la producción de colágeno para una piel más firme, tersa y con efecto lifting progresivo.'} />
            </div>
        </div>
    )
}
