import { motion, useAnimation } from 'framer-motion';
import { staggerGridSlow, itemVariant, viewportOptions } from '../utils/animations';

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

const TestimonialsSection = () => {
  return (
    <motion.section 
      className="testimonials"
      initial="hidden"
      whileInView="visible"
      viewport={viewportOptions}
      variants={staggerGridSlow}
      aria-labelledby="testimonials-heading"
    >
      <div className="container">
        <p className="section-tag section-tag--gold">REAL STORIES</p>
        <h2 id="testimonials-heading" className="problem__title">
          <span className="problem__title-light">Real money.</span>
          <span className="problem__title-bold">Real impact.</span>
        </h2>
        <p className="problem__desc testimonials__subtitle">
          From Nigerians who stopped hoping and started knowing.
        </p>

        <motion.div 
          className="testimonials__grid"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
        >
          <TestimonialCard 
            message="I thought my ₦150k was gone forever. TransferSure had it resolved in 20 minutes. I was in shock."
            name="Tunde A."
            role="Sales Manager, Lagos"
            initial="T"
          />
          <TestimonialCard 
            message="During a business emergency, this saved everything. Fast, clear, and it actually worked."
            name="Amaka E."
            role="Business Owner, Abuja"
            initial="A"
          />
          <TestimonialCard 
            message="I used to dread sending large transfers. Now I send with confidence knowing TransferSure has my back."
            name="Kunle O."
            role="Freelancer, Port Harcourt"
            initial="K"
          />
        </motion.div>
      </div>
    </motion.section>
  );
};

export default TestimonialsSection;
