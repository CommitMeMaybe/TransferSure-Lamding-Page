import { motion } from 'framer-motion';
import { fadeUp, viewportOptions } from '../utils/animations';

const CTASection = () => {
  return (
    <motion.section 
      className="cta"
      initial="hidden"
      whileInView="visible"
      viewport={viewportOptions}
      variants={fadeUp}
      aria-labelledby="cta-heading"
    >
      <div className="cta__overlay" aria-hidden="true"></div>
      <div className="cta__halo" aria-hidden="true"></div>
      <div className="container cta__content relative">
        <h2 id="cta-heading" className="cta__title">
          <span className="cta__title-light">Stop hoping your money<br/>comes back.</span>
          <span className="cta__title-bold">Start knowing it will.</span>
        </h2>
        <p className="cta__subtitle">It's a new transfer era. 🇳🇬</p>
        <div className="cta__actions">
          <button className="btn btn--accent" aria-label="Protect your transfers now">Protect My Transfers</button>
          <button className="btn btn--outline btn--outline-white" aria-label="Try the service for free">Try It Free</button>
        </div>
      </div>
    </motion.section>
  );
};

export default CTASection;
