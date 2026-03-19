import { RatingStars } from '../../RatingStars/RatingStars';
import './_testimonialCard.scss';

interface Props {
    rating: number;
    text: string;
    author: string;
}

export const TestimonialCard = ({ rating, text, author }: Props) => {
    return (
        <div className='testimonialCard'>
            <RatingStars rating={rating} />
            <p className='testimonialCardText'>{text}</p>
            <p className='testimonialCardAuthor'>{author}</p>
        </div>
    )
}
