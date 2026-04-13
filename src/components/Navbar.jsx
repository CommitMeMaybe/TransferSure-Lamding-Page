import React, { useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const { scrollY } = useScroll();
  const backgroundColor = useTransform(scrollY, [0, 50], ["rgba(250, 247, 242, 0)", "rgba(250, 247, 242, 0.85)"]);
  const backdropFilter = useTransform(scrollY, [0, 50], ["blur(0px)", "blur(12px)"]);
  const boxShadow = useTransform(scrollY, [0, 50], ["0 2px 10px rgba(0,0,0,0)", "0 2px 10px rgba(0,0,0,0.05)"]);
  
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <motion.nav 
      className="navbar"
      style={{ backgroundColor, backdropFilter, boxShadow }}
    >
      <div className="nav-logo">
        <h2>TransferSure</h2>
      </div>
      
      {/* Desktop Links */}
      <ul className="nav-links">
        <li><a href="#how-it-works">How It Works</a></li>
        <li><a href="#features">Features</a></li>
        <li><a href="#pricing">Pricing</a></li>
        <li><a href="#faq">FAQ</a></li>
      </ul>
      <div className="nav-actions">
        <button className="btn-outline">Track a Transfer</button>
        <button className="btn-accent">Get Started Free</button>
      </div>

      {/* Hamburger Icon */}
      <button className="mobile-menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {menuOpen ? (
            <path d="M18 6L6 18M6 6l12 12" />
          ) : (
            <path d="M3 12h18M3 6h18M3 18h18" />
          )}
        </svg>
      </button>

      {/* Mobile Menu Content */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div 
            className="mobile-menu open"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <ul className="nav-links" onClick={() => setMenuOpen(false)}>
              <li><a href="#how-it-works">How It Works</a></li>
              <li><a href="#features">Features</a></li>
              <li><a href="#pricing">Pricing</a></li>
              <li><a href="#faq">FAQ</a></li>
            </ul>
            <div className="nav-actions">
              <button className="btn-outline">Track a Transfer</button>
              <button className="btn-accent" onClick={() => setMenuOpen(false)}>Get Started Free</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
