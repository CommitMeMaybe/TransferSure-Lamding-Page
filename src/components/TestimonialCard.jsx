import React from 'react';
import { motion } from 'framer-motion';

const itemVariant = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 1, ease: "easeOut" } }
};

const TestimonialCard = ({ name, role, message, initial }) => {
  return (
    <motion.div className="testimonial-card-new" variants={itemVariant}>
      <div className="tc-stars">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="#e8940a" xmlns="http://www.w3.org/2000/svg"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/></svg>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="#e8940a" xmlns="http://www.w3.org/2000/svg"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/></svg>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="#e8940a" xmlns="http://www.w3.org/2000/svg"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/></svg>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="#e8940a" xmlns="http://www.w3.org/2000/svg"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/></svg>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="#e8940a" xmlns="http://www.w3.org/2000/svg"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/></svg>
      </div>
      <p className="tc-quote">"{message}"</p>
      <div className="tc-author-area">
        <div className="tc-author-avatar">{initial}</div>
        <div className="tc-author-info">
          <h4>{name}</h4>
          <p>{role}</p>
        </div>
      </div>
    </motion.div>
  );
};

export default TestimonialCard;
