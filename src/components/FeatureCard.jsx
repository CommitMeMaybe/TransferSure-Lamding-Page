import { motion } from 'framer-motion';
import { itemVariant, viewportOptions } from '../utils/animations';

const FeatureCard = ({ title, description }) => {
  return (
    <motion.article 
      className="feature-card" 
      variants={itemVariant}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOptions}
    >
      <h3 className="feature-card__title">{title}</h3>
      <p className="feature-card__desc">{description}</p>
    </motion.article>
  );
};

export default FeatureCard;
