import React from 'react';
import { motion } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 1, ease: 'easeOut' } }
};

const Footer = () => {
  return (
    <motion.footer 
      className="footer"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={fadeUp}
    >
      <div className="footer-grid">
        <div className="footer-col" style={{ maxWidth: '300px' }}>
          <div className="footer-brand">TransferSure</div>
          <p style={{ color: 'var(--primary-gold)', fontSize: '0.9rem' }}>Secure. Reliable. Built for Nigeria 🇳🇬</p>
        </div>
        
        <div className="footer-col">
          <h4>Product</h4>
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
          <a href="#how">How It Works</a>
        </div>
        
        <div className="footer-col">
          <h4>Support</h4>
          <a href="#contact">Contact</a>
          <a href="#faq">FAQ</a>
        </div>
        
        <div className="footer-col">
          <h4>Legal</h4>
          <a href="#privacy">Privacy</a>
          <a href="#terms">Terms</a>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>© 2025 TransferSure Ltd.</p>
        <div className="footer-badges">
          <span className="badge">Bank-grade Security</span>
          <span className="badge">CBN Compliant</span>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
