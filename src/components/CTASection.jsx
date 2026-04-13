import React from 'react';
import { motion } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 1, ease: 'easeOut' } }
};

const CTASection = () => {
  return (
    <>
      <motion.section 
        className="cta-section-new"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={fadeUp}
      >
        <div className="cta-gradient-overlay"></div>
        <div className="cta-halo-bg"></div>
        <div className="container relative" style={{ zIndex: 10 }}>
          <h2 className="cta-title-new">
            <span className="light">Stop hoping your money<br/>comes back.</span>
            <span className="bold">Start knowing it will.</span>
          </h2>
          <p className="cta-subtitle-new">It's a new transfer era. 🇳🇬</p>
          <div className="cta-actions-new">
            <button className="btn-accent">Protect My Transfers</button>
            <button className="btn-outline white">Try It Free</button>
          </div>
        </div>
      </motion.section>
      
      <section className="faq-section">
        <div className="container faq-container">
          <p className="section-tag" style={{ color: 'var(--primary-gold)', marginBottom: '40px' }}>A FEW THINGS YOU MIGHT BE WONDERING</p>
          
          <div className="faq-item">
            <h3>Is my bank account safe to connect?</h3>
            <p>Yes. We use secure, read-only integrations — we can never move or access your funds.</p>
          </div>
          
          <div className="faq-item">
            <h3>What happens when my transfer fails?</h3>
            <p>We detect it instantly, begin automatic escalation, and keep you updated in real time.</p>
          </div>
          
          <div className="faq-item">
            <h3>How fast are most resolutions?</h3>
            <p>Most transfers are resolved within minutes to a few hours — not the days banks take.</p>
          </div>
          
          <div className="faq-item">
            <h3>Which Nigerian banks do you support?</h3>
            <p>We support all major banks and fintech platforms including GTB, Access, Opay, Palmpay, Kuda, and more.</p>
          </div>

          <div className="faq-item">
            <h3>What is the relief credit and how does it work?</h3>
            <p>While your reversal is processing, we provide temporary fund access so your daily life isn't disrupted.</p>
          </div>
        </div>
      </section>
    </>
  );
};

export default CTASection;
