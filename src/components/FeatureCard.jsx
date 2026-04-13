import React from 'react';
import { motion } from 'framer-motion';

const itemVariant = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 1, ease: "easeOut" } }
};

const FeatureCard = ({ title, description }) => {
  return (
    <motion.div className="feature-card" variants={itemVariant}>
      <h3>{title}</h3>
      <p>{description}</p>
    </motion.div>
  );
};

export default FeatureCard;
