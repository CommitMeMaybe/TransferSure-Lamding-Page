import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';

const Hero = () => {
  const NairaC = useAnimation();
  const ShieldC = useAnimation();
  const CheckC = useAnimation();
  const ZapC = useAnimation();
  const FlagC = useAnimation();

  useEffect(() => {
    const run = async (controls, start, rest, delay, floatY, floatDur) => {
      // Set initial state to avoid flicker
      controls.set({ x: start.x, y: start.y, scale: 0.5, opacity: 0 });
      // Phase 1-3
      await controls.start({
        x: [start.x, 0, 0, rest.x],
        y: [start.y, 0, 100, rest.y],
        scale: [0.5, 1, 0, 1],
        opacity: [0, 1, 1, 1],
        transition: { duration: 3.5, times: [0, 0.4, 0.6, 1], ease: "easeInOut", delay }
      });
      // Phase 4: Infinite Float
      controls.start({
        y: [rest.y, rest.y - floatY, rest.y, rest.y + floatY, rest.y],
        transition: { duration: floatDur, repeat: Infinity, ease: "easeInOut" }
      });
    };

    run(NairaC, {x: -500, y: -300}, {x: -400, y: -200}, 0, 20, 4);
    run(ShieldC, {x: 500, y: -350}, {x: 350, y: -150}, 0.1, 18, 5);
    run(CheckC, {x: -450, y: 400}, {x: -350, y: 150}, 0.2, 15, 4.5);
    run(ZapC, {x: 400, y: -200}, {x: 450, y: 50}, 0.25, 18, 4.8);
    run(FlagC, {x: 480, y: 380}, {x: 350, y: 200}, 0.15, 22, 5.5);
  }, []);

  return (
    <section className="hero-centered">
      <div className="hero-container relative">
        <div className="hero-center-point">
          <motion.div className="floating-icon n-icon" animate={NairaC}>
            <span className="naira-text">₦</span>
          </motion.div>
          <motion.div className="floating-icon check-icon" animate={CheckC}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20 6L9 17L4 12" stroke="#008236" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </motion.div>
          <motion.div className="floating-icon shield-icon" animate={ShieldC}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 22S20 18 20 10V5L12 2L4 5V10C4 18 12 22 12 22Z" stroke="#e8940a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </motion.div>
          <motion.div className="floating-icon flash-icon" animate={ZapC}>
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" fill="#e8940a" stroke="#e8940a" strokeWidth="2" strokeLinejoin="round"/>
            </svg>
          </motion.div>
          <motion.div className="floating-icon flag-icon" animate={FlagC}>
            <span className="flag-text">🇳🇬</span>
          </motion.div>
        </div>
        
        {/* Main Content */}
        <div className="hero-content">
          <motion.div 
            initial={{ opacity: 0, y: 50 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 1, ease: "easeOut" }}
            className="hero-headline"
          >
            <span className="text-line">Never</span>
            <span className="text-line pill-black-container"><span className="pill-black">lose</span></span>
            <span className="text-line">your</span>
            <span className="text-line pill-gold-container"><span className="pill-gold">money</span></span>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 50 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 1, ease: "easeOut", delay: 0.15 }}
            className="hero-text-block"
          >
            <p className="hero-subtitle">
              Experience instant transfer protection and resolution for Nigerian bank transfers. Track every naira, get live updates, and resolve failed transfers in minutes.
            </p>
            <button className="btn-dark-pill">Protect My Transfers</button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
