import { motion } from 'framer-motion';
import { itemVariant, viewportOptions } from '../utils/animations';

const TestimonialCard = ({ name, role, message, initial }) => {
  return (
    <motion.article 
      className="testimonial-card" 
      variants={itemVariant}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOptions}
    >
      <div className="testimonial-card__stars" aria-label="5 out of 5 stars" role="img">
        {[...Array(5)].map((_, i) => (
          <svg key={i} width="20" height="20" viewBox="0 0 24 24" fill="#e8940a" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/>
          </svg>
        ))}
      </div>
      <blockquote className="testimonial-card__quote">"{message}"</blockquote>
      <div className="testimonial-card__author">
        <div className="testimonial-card__avatar" aria-hidden="true">{initial}</div>
        <div>
          <cite className="testimonial-card__name">{name}</cite>
          <p className="testimonial-card__role">{role}</p>
        </div>
      </div>
    </motion.article>
  );
};

export default TestimonialCard;
