import { useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const { scrollY } = useScroll();
  const backgroundColor = useTransform(scrollY, [0, 50], ["rgba(250, 247, 242, 0)", "rgba(250, 247, 242, 0.85)"]);
  const backdropFilter = useTransform(scrollY, [0, 50], ["blur(0px)", "blur(12px)"]);
  const boxShadow = useTransform(scrollY, [0, 50], ["0 2px 10px rgba(0,0,0,0)", "0 2px 10px rgba(0,0,0,0.05)"]);
  
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { href: '#how-it-works', label: 'How It Works' },
    { href: '#features', label: 'Features' },
    { href: '#pricing', label: 'Pricing' },
    { href: '#faq', label: 'FAQ' }
  ];

  return (
    <motion.nav 
      className="navbar"
      style={{ backgroundColor, backdropFilter, boxShadow }}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="navbar__logo">
        <a href="#" aria-label="TransferSure - Go to homepage">
          <h2>TransferSure</h2>
        </a>
      </div>
      
      <ul className="navbar__links" role="list">
        {navLinks.map((link) => (
          <li key={link.href}>
            <a href={link.href} aria-label={link.label}>{link.label}</a>
          </li>
        ))}
      </ul>
      <div className="navbar__actions">
        <button className="btn btn--outline" aria-label="Track a transfer">Track a Transfer</button>
        <button className="btn btn--accent" aria-label="Get started for free">Get Started Free</button>
      </div>

      <button 
        className="navbar__mobile-btn" 
        onClick={() => setMenuOpen(!menuOpen)}
        aria-expanded={menuOpen}
        aria-controls="mobile-menu"
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {menuOpen ? (
            <path d="M18 6L6 18M6 6l12 12" />
          ) : (
            <path d="M3 12h18M3 6h18M3 18h18" />
          )}
        </svg>
      </button>

      <AnimatePresence>
        {menuOpen && (
          <motion.div 
            id="mobile-menu"
            className="navbar__mobile-menu navbar__mobile-menu--open"
            role="menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <ul className="navbar__links" role="list">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} role="menuitem" onClick={() => setMenuOpen(false)}>{link.label}</a>
                </li>
              ))}
            </ul>
            <div className="navbar__actions">
              <button className="btn btn--outline" aria-label="Track a transfer">Track a Transfer</button>
              <button className="btn btn--accent" aria-label="Get started for free" onClick={() => setMenuOpen(false)}>Get Started Free</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
