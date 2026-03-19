import { Title } from '@/components/ui/Title/Title'
import { ResultCard } from '@/components/ui/Result/ResultCard/ResultCard'
import './_results.scss'

export const Results = () => (
    <div id='results' className='resultsSection'>
        <Title text='Resultados' subTitle='Resultados que hablan por sí solos' subTitle2='Nuestro enfoque prioriza lo natural. Cada resultado refleja armonía, equilibrio y la belleza propia de cada paciente.' />
        <div className='resultsSectionCards'>
            <ResultCard background='/beforeAfter.jpg' title='Antes . Después' />
            <ResultCard background='/room.jpg' title='Consultorio · Ambiente premium' />
        </div>
    </div>
)
