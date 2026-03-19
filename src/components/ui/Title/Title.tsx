import './_title.scss';

interface Props {
  text: string;
  subTitle?: string;
  subTitle2?: string;
}

export const Title = ({ text, subTitle, subTitle2 }: Props) => {
  return (
    <div className='titleContainer'>
      <div className='intro'>{text}</div>
      {subTitle && <h2 className='subtitle'>{subTitle}</h2>}
      {subTitle2 && <h2 className='subtitle2'>{subTitle2}</h2>}
    </div>
  )
}
