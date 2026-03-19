import './_resultCard.scss'

interface Props {
    background: string;
    title: string;
}

export const ResultCard = ({
    background,
    title,
}: Props) => {
    const backgroundImage = background.trim().startsWith('url(')
        ? background
        : `url(${background})`

    return (
        <div style={{ backgroundImage }} className='resultCard'>

            <div className='resultCardContent'>
                <p className='resultCardTitle'>{title}</p>
            </div>
        </div>
    )
}
