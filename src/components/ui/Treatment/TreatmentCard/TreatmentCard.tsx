import React from 'react';
import './_treatmentCard.scss';

interface Props {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export const TreatmentCard = ({ icon, title, description }: Props) => {
  return (
    <div className='treatmentCard'>
      <div className='iconWrapper'>
        {icon}
      </div>
      <h3 className='treatmentTitle'>{title}</h3>
      <p className='treatmentDescription'>{description}</p>
    </div>
  )
}
