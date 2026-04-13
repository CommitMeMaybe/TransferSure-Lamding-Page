import React from 'react';
import TestimonialCard from './TestimonialCard';
import { motion } from 'framer-motion';

const staggerGrid = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 1, ease: "easeOut" } }
};

const TestimonialsSection = () => {
  return (
    <motion.section 
      className="testimonials"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={fadeUp}
    >
      <div className="container">
        <p className="section-tag" style={{ color: 'var(--primary-gold)' }}>REAL STORIES</p>
        <h2 className="problem-title">
          <span className="light">Real money.</span>
          <span className="bold">Real impact.</span>
        </h2>
        <p className="problem-desc" style={{ marginBottom: '40px' }}>
          From Nigerians who stopped hoping and started knowing.
        </p>

        <motion.div 
          className="testimonials-grid-new"
          variants={staggerGrid}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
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
