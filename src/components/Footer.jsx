import { motion } from 'framer-motion';
import { fadeUp, viewportOptions } from '../utils/animations';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <motion.footer 
      className="footer"
      initial="hidden"
      whileInView="visible"
      viewport={viewportOptions}
      variants={fadeUp}
      role="contentinfo"
    >
      <div className="footer__grid">
        <div className="footer__col">
          <div className="footer__brand">TransferSure</div>
          <p className="footer__tagline">Secure. Reliable. Built for Nigeria 🇳🇬</p>
        </div>
        
        <nav className="footer__col" aria-label="Product links">
          <h4 className="footer__heading">Product</h4>
          <a href="#features" className="footer__link">Features</a>
          <a href="#pricing" className="footer__link">Pricing</a>
          <a href="#how-it-works" className="footer__link">How It Works</a>
        </nav>
        
        <nav className="footer__col" aria-label="Support links">
          <h4 className="footer__heading">Support</h4>
          <a href="#contact" className="footer__link">Contact</a>
          <a href="#faq" className="footer__link">FAQ</a>
        </nav>
        
        <nav className="footer__col" aria-label="Legal links">
          <h4 className="footer__heading">Legal</h4>
          <a href="#privacy" className="footer__link">Privacy</a>
          <a href="#terms" className="footer__link">Terms</a>
        </nav>
      </div>
      
      <div className="footer__bottom">
        <p>© {currentYear} TransferSure Ltd.</p>
        <div className="footer__badges">
          <span className="footer__badge">Bank-grade Security</span>
          <span className="footer__badge">CBN Compliant</span>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
