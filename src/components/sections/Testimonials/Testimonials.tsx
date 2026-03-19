import { Title } from '@/components/ui/Title/Title';
import { TestimonialCard } from '@/components/ui/Testimonial/TestimonialCard/TestimonialCard';
import './_testimonials.scss';

export const Testimonials = () => {
    return (
        <div className='testimonials' id='testimonials'>
            <Title text='Testimonios' subTitle='Lo que dicen mis pacientes' />
            <div className='testimonialsGrid'>
                <TestimonialCard rating={5} text={'"Brenda es una profesional excepcional. Su atención personalizada y resultados naturales superaron mis expectativas. ¡Recomendada al 100%!"'} author="María G." />
                <TestimonialCard rating={4} text={'"Estoy encantada con los resultados obtenidos gracias a Brenda. Su enfoque cuidadoso y su habilidad para realzar mi belleza natural me hicieron sentir segura y feliz con mi apariencia."'} author="Laura M." />
                <TestimonialCard rating={4} text={'"Brenda es una experta en su campo. Su atención al detalle y su habilidad para crear resultados naturales me dejaron impresionada. ¡Estoy muy satisfecha con mi experiencia!"'} author="Sofía R." />
                <TestimonialCard rating={5} text={'"Brenda es una profesional increíble. Su enfoque personalizado y su habilidad para realzar mi belleza natural me hicieron sentir segura y feliz con los resultados. ¡Recomendada al 100%!"'} author="Ana P." />
                <TestimonialCard rating={5} text={'"Brenda es una experta en su campo. Su atención al detalle y su habilidad para crear resultados naturales me dejaron impresionada. ¡Estoy muy satisfecha con mi experiencia!"'} author="Carla S." />
                <TestimonialCard rating={4} text={'"Brenda es una profesional excepcional. Su atención personalizada y resultados naturales superaron mis expectativas. ¡Recomendada al 100%!"'} author="Lucía T." />
            </div>
        </div>
    )
}
