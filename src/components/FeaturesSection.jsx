import React, { useEffect, useRef, useState } from 'react';
import FeatureCard from './FeatureCard';
import { motion, useInView, useAnimation, AnimatePresence } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 1, ease: 'easeOut' } }
};

const slideLeft = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { duration: 1, ease: 'easeOut' } }
};

const slideRight = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { duration: 1, ease: 'easeOut' } }
};

const staggerGrid = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

const RealTimeTrackingCard = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    // Individual controls for fine-grained sequencing
    const controlsTick1 = useAnimation();
    const controlsTickSVG1 = useAnimation();
    const controlsPlane = useAnimation();
    
    const controlsTick2 = useAnimation();
    const controlsTickSVG2 = useAnimation();
    const controlsGear = useAnimation();
    
    const controlsTick3 = useAnimation();
    const controlsTickSVG3 = useAnimation();
    const controlsNaira = useAnimation();
    const controlsWallet = useAnimation();

    useEffect(() => {
        if (isInView) {
            const sequence = async () => {
                // Phase 1: Sent
                controlsPlane.start({
                    x: [0, 150],
                    y: [0, -20],
                    opacity: [0, 1, 0],
                    rotate: [0, 15],
                    transition: { duration: 1.5, ease: "easeInOut" }
                });
                await new Promise(r => setTimeout(r, 800));
                controlsTick1.start({ backgroundColor: "#00c950", transition: { duration: 0.4 } });
                controlsTickSVG1.start({ opacity: 1, scale: [0, 1.2, 1], transition: { duration: 0.4 } });

                await new Promise(r => setTimeout(r, 1000));

                // Phase 2: Processing
                controlsGear.start({
                    rotate: 360,
                    opacity: [0, 1, 1, 0],
                    transition: { duration: 2, repeat: 1, ease: "linear" }
                });
                await new Promise(r => setTimeout(r, 1500));
                controlsTick2.start({ backgroundColor: "#00c950", transition: { duration: 0.4 } });
                controlsTickSVG2.start({ opacity: 1, scale: [0, 1.2, 1], transition: { duration: 0.4 } });

                await new Promise(r => setTimeout(r, 1000));

                // Phase 3: Received
                controlsTick3.start({ backgroundColor: "#00c950", transition: { duration: 0.4 } });
                controlsTickSVG3.start({ opacity: 1, scale: [0, 1.2, 1], transition: { duration: 0.4 } });
                
                // Naira Drop Animation
                await new Promise(r => setTimeout(r, 400));
                await controlsNaira.start({
                    opacity: 1,
                    y: [-40, 0],
                    x: [20, 0],
                    scale: [0.5, 1],
                    transition: { 
                        duration: 0.6, 
                        type: "spring", 
                        stiffness: 300, 
                        damping: 15 
                    }
                });

                // Wallet Reaction
                controlsWallet.start({
                    scale: [1, 1.25, 0.95, 1],
                    rotate: [0, -10, 5, 0],
                    transition: { duration: 0.5, ease: "easeOut" }
                });
                
                // Final Naira settled feel
                controlsNaira.start({
                    y: [0, -2, 0],
                    transition: { duration: 0.3, repeat: 1 }
                });
            };
            sequence();
        }
    }, [isInView, controlsTick1, controlsTick2, controlsTick3, controlsTickSVG1, controlsTickSVG2, controlsTickSVG3, controlsPlane, controlsGear, controlsNaira, controlsWallet]);

    return (
        <div className="tracker-card-new" ref={ref}>
            <div className="tc-header">
                <div className="tc-header-text">
                    <p className="tc-label">Transfer to</p>
                    <h4 className="tc-name">Chidi Okafor</h4>
                </div>
                <div className="tc-badge success">Resolved</div>
            </div>
            
            <div className="tc-amount-block">
                <h2 className="tc-amount">₦75,000</h2>
                <p className="tc-label">Resolved in 8 mins</p>
            </div>
            
            <div className="tc-status-list">
                {/* Status 1 */}
                <div className="tc-status-item">
                    <motion.div className="tc-tick-wrapper" animate={controlsTick1} initial={{ backgroundColor: "#e5e7eb", width: 24, height: 24, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                        <motion.svg width="14" height="14" viewBox="0 0 24 24" fill="none" animate={controlsTickSVG1} initial={{ opacity: 0 }}>
                            <path d="M5 12L10 17L20 7" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                        </motion.svg>
                    </motion.div>
                    <span className="tc-status-text">Sent</span>
                    <motion.div className="tc-anim-icon" animate={controlsPlane} initial={{ opacity: 0, x: 0 }}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--primary-gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M22 2L11 13M22 2L15 22L11 13M22 2L2 9L11 13" />
                        </svg>
                    </motion.div>
                </div>
                
                {/* Status 2 */}
                <div className="tc-status-item">
                    <motion.div className="tc-tick-wrapper" animate={controlsTick2} initial={{ backgroundColor: "#e5e7eb", width: 24, height: 24, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                        <motion.svg width="14" height="14" viewBox="0 0 24 24" fill="none" animate={controlsTickSVG2} initial={{ opacity: 0 }}>
                            <path d="M5 12L10 17L20 7" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                        </motion.svg>
                    </motion.div>
                    <span className="tc-status-text">Processing</span>
                    <motion.div className="tc-anim-icon" animate={controlsGear} initial={{ opacity: 0, rotate: 0 }}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--primary-gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="3" />
                            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1Z" />
                        </svg>
                    </motion.div>
                </div>
                
                {/* Status 3 */}
                <div className="tc-status-item tc-last">
                    <motion.div className="tc-tick-wrapper" animate={controlsTick3} initial={{ backgroundColor: "#e5e7eb", width: 24, height: 24, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                        <motion.svg width="14" height="14" viewBox="0 0 24 24" fill="none" animate={controlsTickSVG3} initial={{ opacity: 0 }}>
                            <path d="M5 12L10 17L20 7" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                        </motion.svg>
                    </motion.div>
                    <span className="tc-status-text">Received</span>
                    
                    <div className="tc-wallet-container" style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                        <motion.div 
                            className="tc-naira-coin" 
                            animate={controlsNaira} 
                            initial={{ opacity: 0, y: -20, x: 10 }}
                            style={{ 
                                position: 'absolute', 
                                top: -15, 
                                right: 8, 
                                color: 'var(--primary-gold)', 
                                fontWeight: 'bold',
                                fontSize: '14px',
                                zIndex: 5
                            }}
                        >
                            ₦
                        </motion.div>
                        <motion.div className="tc-anim-icon tc-wallet-wrapper" animate={controlsWallet} initial={{ scale: 1 }}>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--primary-gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M20 12V8H6a2 2 0 0 1-2-2c0-1.1.9-2 2-2h12v4" />
                                <path d="M4 6v12c0 1.1.9 2 2 2h14v-4" />
                                <path d="M18 12a2 2 0 0 0-2 2c0 1.1.9 2 2 2h4v-4h-4z" />
                            </svg>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const EscalationTimelineCard = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const timelineItems = [
      { time: "09:42", text: "Transfer flagged", color: "#e8940a", delay: 0.2 },
      { time: "09:43", text: "Bank notified automatically", color: "#e8940a", delay: 0.7 },
      { time: "09:51", text: "Resolution confirmed", color: "#e8940a", delay: 1.2 },
      { time: "09:54", text: "₦150,000 returned", color: "#22c55e", delay: 1.7, textBold: true }
    ];

    return (
        <div className="timeline-card-new" ref={ref}>
            <h3 className="tm-title">Escalation Timeline</h3>
            <div className="tm-list">
              {timelineItems.map((item, i) => (
                  <div className="tm-item" key={i}>
                      <div className="tm-dot-wrapper" style={{ position: 'relative', width: 10, height: 10 }}>
                          <motion.div 
                            className="tm-dot-pulse"
                            initial={{ scale: 1, opacity: 0 }}
                            animate={isInView ? { 
                                scale: [1, 2.5, 1], 
                                opacity: [0, 0.5, 0] 
                            } : {}}
                            transition={{ 
                                duration: 1, 
                                delay: item.delay,
                                ease: "easeOut"
                            }}
                            style={{ 
                                position: 'absolute', 
                                top: 0, left: 0, 
                                width: '100%', height: '100%', 
                                borderRadius: '50%', 
                                backgroundColor: item.color 
                            }}
                          />
                          <motion.div 
                            className="tm-dot" 
                            style={{ backgroundColor: "#e5e7eb" }}
                            initial={{ backgroundColor: "#e5e7eb" }}
                            animate={isInView ? { 
                                backgroundColor: ["#e5e7eb", item.color],
                                scale: [1, 1.2, 1]
                            } : {}}
                            transition={{ 
                                duration: 0.5, 
                                delay: item.delay + 0.3,
                                ease: "backOut"
                            }}
                            style={{ width: 10, height: 10, borderRadius: "50%", position: 'relative', zIndex: 2 }}
                          />
                      </div>
                      <span className="tm-time">{item.time}</span>
                      <motion.span 
                        className="tm-text" 
                        initial={{ opacity: 0, x: -5 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.4, delay: item.delay + 0.4 }}
                        style={{ 
                            color: item.textBold ? item.color : '#1a0f00', 
                            fontWeight: item.textBold ? '600' : '400' 
                        }}
                      >
                        {item.text}
                      </motion.span>
                  </div>
              ))}
            </div>
        </div>
    );
};

const ReliefCreditCard = () => {
    return (
        <div className="relief-card-new">
            <div className="rc-header">
                <h4 className="rc-title" style={{ fontSize: "17px", fontWeight: "500" }}>Relief Credit Active</h4>
                <div className="tc-badge warning">Active</div>
            </div>
            <div className="rc-amount-block" style={{ marginBottom: "16px" }}>
                <h2 className="rc-amount" style={{ fontSize: "38px", fontWeight: "600", marginBottom: "0" }}>₦50,000</h2>
                <p className="rc-label">available to use now</p>
            </div>
            <div className="rc-footer" style={{ marginTop: "24px" }}>
                <p className="rc-footer-label" style={{ marginBottom: "4px" }}>Reversal expected in</p>
                <h3 className="rc-footer-val" style={{ fontSize: "28px" }}>
                    ~1 mins
                </h3>
            </div>
        </div>
    );
};

const FeaturesSection = () => {
  return (
    <>
      <motion.section className="banner-section" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeUp}>
        <div className="container">
          <h2 className="banner-title">
            <span className="light">Resolution in minutes.</span> <span className="bold">Not days.</span>
          </h2>
          <p className="banner-desc">
            We step in the moment your transfer fails — escalating to banks, tracking across networks, and crediting you temporarily while we fight for your money.
          </p>
        </div>
      </motion.section>

      <motion.section className="problem-section" id="how-it-works" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={fadeUp}>
        <div className="container">
          <p className="section-tag style-dark">THE PROBLEM</p>
          <h2 className="problem-title">
            <span className="light">The future of Nigerian banking</span> <span className="bold">is broken.</span>
          </h2>
          <p className="problem-desc">
            You send money. Your account is debited. The recipient gets nothing. And you're left on hold, waiting days, with zero visibility into what happened to your ₦.
          </p>
          <motion.div className="cards-grid" variants={staggerGrid} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
            <FeatureCard title="Debit Successful, Credit Pending" description="Your money leaves. It doesn't arrive." />
            <FeatureCard title="Days of Customer Care Hold" description="Endless waiting with no real answers." />
            <FeatureCard title="Reversals That Take Weeks" description="By the time it's back, the damage is done." />
          </motion.div>
        </div>
      </motion.section>

      <motion.section className="value-prop-section" id="features" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={slideLeft}>
        <div className="container value-prop-content">
          <div className="value-prop-text">
            <p className="section-tag" style={{ color: 'var(--primary-gold)' }}>REAL-TIME TRACKING</p>
            <h2 className="value-title-new">
              <span className="light">Instant visibility.</span>
              <span className="bold">Total clarity.</span>
            </h2>
            <p className="value-desc-new">
              Our system tracks your transfer across every payment network the moment it leaves your account. No more guessing. No more refreshing.
            </p>
          </div>
          <div className="value-prop-visual-new">
            <RealTimeTrackingCard />
          </div>
        </div>
      </motion.section>

      <motion.section className="value-prop-section" style={{ backgroundColor: '#fff' }} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={slideRight}>
        <div className="container value-prop-content">
          <div className="value-prop-visual-new">
            <EscalationTimelineCard />
          </div>
          <div className="value-prop-text">
            <p className="section-tag" style={{ color: 'var(--primary-gold)' }}>SMART ESCALATION</p>
            <h2 className="value-title-new">
              <span className="light">We don't wait.</span>
              <span className="bold">We push.</span>
            </h2>
            <p className="value-desc-new">
              The moment we detect a failure, we automatically escalate to your bank and payment processor — keeping you updated with clear, live status the whole way.
            </p>
          </div>
        </div>
      </motion.section>

      <motion.section className="value-prop-section" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={slideLeft}>
        <div className="container value-prop-content">
          <div className="value-prop-text">
            <p className="section-tag" style={{ color: 'var(--primary-gold)' }}>INSTANT RELIEF CREDIT</p>
            <h2 className="value-title-new">
              <span className="light">Your money,</span>
              <span className="bold">before the reversal.</span>
            </h2>
            <p className="value-desc-new">
              While we work on your resolution, we give you temporary access to the stuck funds. Because life doesn't pause for bank delays.
            </p>
          </div>
          <div className="value-prop-visual-new">
             <ReliefCreditCard />
          </div>
        </div>
      </motion.section>

      <motion.section className="why-section" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeUp}>
        <div className="container">
          <p className="section-tag text-gold">WHY TRANSFERSURE</p>
          <h2 className="problem-title" style={{ color: '#fff' }}>
            <span className="light" style={{ color: 'rgba(255,255,255,0.9)' }}>Your bank reacts slowly.</span> 
            <span className="bold">We act instantly.</span>
          </h2>
          
          <div className="comparison-grid">
            <div className="compare-col">
              <h3>Traditional Banks</h3>
              <div className="compare-item"><p>Slow to respond</p></div>
              <div className="compare-item"><p>Vague status updates</p></div>
              <div className="compare-item"><p>Manual escalation</p></div>
              <div className="compare-item"><p>Days for reversals</p></div>
              <div className="compare-item"><p>You do all the chasing</p></div>
            </div>
            
            <div className="compare-col highlight">
              <h3>TransferSure</h3>
              <div className="compare-item"><p>Instant detection</p></div>
              <div className="compare-item"><p>Real-time visibility</p></div>
              <div className="compare-item"><p>Automatic escalation</p></div>
              <div className="compare-item"><p>Minutes for resolution</p></div>
              <div className="compare-item"><p>We fight for your money</p></div>
            </div>
          </div>
        </div>
      </motion.section>
    </>
  );
};

export default FeaturesSection;
