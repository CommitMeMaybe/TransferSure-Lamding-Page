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
    return (
        <div className="tracker-card-new">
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
                <div className="tc-status-item">
                    <div className="tc-tick-wrapper active">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                            <path d="M5 12L10 17L20 7" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                    </div>
                    <span className="tc-status-text">Sent</span>
                </div>
                
                <div className="tc-status-item">
                    <div className="tc-tick-wrapper active">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                            <path d="M5 12L10 17L20 7" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                    </div>
                    <span className="tc-status-text">Processing</span>
                </div>
                
                <div className="tc-status-item tc-last">
                    <div className="tc-tick-wrapper active">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                            <path d="M5 12L10 17L20 7" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                    </div>
                    <span className="tc-status-text">Received</span>
                    <div className="tc-anim-icon tc-wallet-wrapper">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                            <rect x="2" y="6" width="20" height="14" rx="2" stroke="#e8940a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M16 14H22V18H16V14Z" stroke="#e8940a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                    </div>
                </div>
            </div>
        </div>
    );
};

const EscalationTimelineCard = () => {
    // ... Keep this unchanged for now ...
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const timelineItems = [
      { time: "09:42", text: "Transfer flagged", color: "#e8940a", delay: 0 },
      { time: "09:43", text: "Bank notified automatically", color: "#e8940a", delay: 0 },
      { time: "09:51", text: "Resolution confirmed", color: "#e8940a", delay: 0 },
      { time: "09:54", text: "₦150,000 returned", color: "#22c55e", delay: 0, textBold: true }
    ];

    return (
        <div className="timeline-card-new" ref={ref}>
            <h3 className="tm-title">Escalation Timeline</h3>
            <div className="tm-list">
              {timelineItems.map((item, i) => (
                  <div className="tm-item" key={i}>
                      <div className="tm-dot" style={{ backgroundColor: item.color }} />
                      <span className="tm-time">{item.time}</span>
                      <span className="tm-text" style={{ color: item.textBold ? item.color : '#1a0f00', fontWeight: item.textBold ? '500' : '300' }}>{item.text}</span>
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
