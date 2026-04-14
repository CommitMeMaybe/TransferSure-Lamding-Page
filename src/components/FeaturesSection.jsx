import { useEffect, useRef, useState } from 'react';
import FeatureCard from './FeatureCard';
import { motion, useInView, useAnimation } from 'framer-motion';
import { fadeUp, slideLeft, slideRight, staggerGrid, viewportOptions } from '../utils/animations';

const RealTimeTrackingCard = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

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
                controlsPlane.start({
                    x: [0, 150],
                    y: [0, -20],
                    opacity: [0, 1, 0],
                    rotate: [0, 15],
                    transition: { duration: 1.5, ease: "easeInOut" }
                });
                await new Promise(r => setTimeout(r, 800));
                controlsTick1.start({ backgroundColor: "#00c950", transition: { duration: 0.4 } });
                controlsTickSVG1.start({ scale: [0, 1.2, 1], transition: { duration: 0.4, ease: "backOut" } });

                await new Promise(r => setTimeout(r, 1000));

                controlsGear.start({
                    rotate: 360,
                    opacity: [0, 1, 1, 0],
                    transition: { duration: 2, repeat: 1, ease: "linear" }
                });
                await new Promise(r => setTimeout(r, 1500));
                controlsTick2.start({ backgroundColor: "#00c950", transition: { duration: 0.4 } });
                controlsTickSVG2.start({ scale: [0, 1.2, 1], transition: { duration: 0.4, ease: "backOut" } });

                await new Promise(r => setTimeout(r, 1000));

                controlsTick3.start({ backgroundColor: "#00c950", transition: { duration: 0.4 } });
                controlsTickSVG3.start({ scale: [0, 1.2, 1], transition: { duration: 0.4, ease: "backOut" } });
                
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

                controlsWallet.start({
                    scale: [1, 1.25, 0.95, 1],
                    rotate: [0, -10, 5, 0],
                    transition: { duration: 0.5, ease: "easeOut" }
                });
                
                controlsNaira.start({
                    y: [0, -2, 0],
                    transition: { duration: 0.3, repeat: 1 }
                });
            };
            sequence();
        }
    }, [isInView, controlsTick1, controlsTick2, controlsTick3, controlsTickSVG1, controlsTickSVG2, controlsTickSVG3, controlsPlane, controlsGear, controlsNaira, controlsWallet]);

    return (
        <div className="tracker-card" ref={ref} role="img" aria-label="Real-time transfer tracking visualization showing sent, processing, and received states">
            <div className="tracker-card__header">
                <div>
                    <p className="tracker-card__label">Transfer to</p>
                    <h4 className="tracker-card__name">Chidi Okafor</h4>
                </div>
                <div className="tracker-card__badge tracker-card__badge--success" aria-label="Status: Resolved">Resolved</div>
            </div>
            
            <div className="tracker-card__amount-block">
                <h2 className="tracker-card__amount">₦75,000</h2>
                <p className="tracker-card__label">Resolved in 8 mins</p>
            </div>
            
            <div className="tracker-card__status-list" role="list" aria-label="Transfer status timeline">
                <div className="tracker-card__status-item" role="listitem">
                    <motion.div 
                        className="tracker-card__tick"
                        animate={controlsTick1} 
                    />
                    <span className="tracker-card__text">Sent</span>
                    <motion.div className="tracker-card__icon" animate={controlsPlane}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M22 2L11 13M22 2L15 22L11 13M22 2L2 9L11 13" />
                        </svg>
                    </motion.div>
                    <motion.svg 
                        width="14" 
                        height="14" 
                        viewBox="0 0 24 24" 
                        fill="none"
                        stroke="white" 
                        strokeWidth="3" 
                        strokeLinecap="round" 
                        strokeLinejoin="round"
                        animate={controlsTickSVG1}
                        initial={{ scale: 0 }}
                        style={{ position: 'absolute', marginLeft: '5px' }}
                    >
                        <path d="M5 12L10 17L20 7"/>
                    </motion.svg>
                </div>
                
                <div className="tracker-card__status-item" role="listitem">
                    <motion.div 
                        className="tracker-card__tick"
                        animate={controlsTick2} 
                    />
                    <span className="tracker-card__text">Processing</span>
                    <motion.div className="tracker-card__icon" animate={controlsGear}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="3" />
                            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1Z" />
                        </svg>
                    </motion.div>
                    <motion.svg 
                        width="14" 
                        height="14" 
                        viewBox="0 0 24 24" 
                        fill="none"
                        stroke="white" 
                        strokeWidth="3" 
                        strokeLinecap="round" 
                        strokeLinejoin="round"
                        animate={controlsTickSVG2}
                        initial={{ scale: 0 }}
                        style={{ position: 'absolute', marginLeft: '5px' }}
                    >
                        <path d="M5 12L10 17L20 7"/>
                    </motion.svg>
                </div>
                
                <div className="tracker-card__status-item tracker-card__status-item--last" role="listitem">
                    <motion.div 
                        className="tracker-card__tick"
                        animate={controlsTick3} 
                    />
                    <span className="tracker-card__text">Received</span>
                    
                    <div className="tracker-card__wallet-container">
                        <motion.div 
                            className="tracker-card__naira" 
                            animate={controlsNaira}
                        >
                            ₦
                        </motion.div>
                        <motion.div className="tracker-card__icon" animate={controlsWallet}>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M20 12V8H6a2 2 0 0 1-2-2c0-1.1.9-2 2-2h12v4" />
                                <path d="M4 6v12c0 1.1.9 2 2 2h14v-4" />
                                <path d="M18 12a2 2 0 0 0-2 2c0 1.1.9 2 2 2h4v-4h-4z" />
                            </svg>
                        </motion.div>
                    </div>
                    <motion.svg 
                        width="14" 
                        height="14" 
                        viewBox="0 0 24 24" 
                        fill="none"
                        stroke="white" 
                        strokeWidth="3" 
                        strokeLinecap="round" 
                        strokeLinejoin="round"
                        animate={controlsTickSVG3}
                        initial={{ scale: 0 }}
                        style={{ position: 'absolute', marginLeft: '5px' }}
                    >
                        <path d="M5 12L10 17L20 7"/>
                    </motion.svg>
                </div>
            </div>
        </div>
    );
};

const EscalationTimelineCard = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const timelineItems = [
      { time: "09:42", text: "Transfer flagged", color: "#e8940a", delay: 0.4 },
      { time: "09:43", text: "Bank notified automatically", color: "#e8940a", delay: 1.4 },
      { time: "09:51", text: "Resolution confirmed", color: "#e8940a", delay: 2.4 },
      { time: "09:54", text: "₦150,000 returned", color: "#22c55e", delay: 3.4, textBold: true }
    ];

    return (
        <div className="timeline-card" ref={ref} role="img" aria-label="Escalation timeline showing transfer resolution progress">
            <h3 className="timeline-card__title">Escalation Timeline</h3>
            <div className="timeline-card__list" role="list" aria-label="Timeline events">
              {timelineItems.map((item, i) => (
                  <div className="timeline-card__item" key={i} role="listitem">
                      <div className="timeline-card__dot-wrapper">
                          <motion.div 
                            animate={isInView ? { 
                                scale: [1, 2.5, 1], 
                                opacity: [0, 0.5, 0] 
                            } : {}}
                            transition={{ 
                                duration: 1.5, 
                                delay: item.delay,
                                ease: "easeOut"
                            }}
                            className="timeline-card__dot-pulse"
                            style={{ backgroundColor: item.color }}
                          />
                          <motion.div 
                            className="timeline-card__dot" 
                            initial={{ backgroundColor: "#e5e7eb" }}
                            animate={isInView ? { 
                                backgroundColor: ["#e5e7eb", item.color],
                                scale: [1, 1.2, 1]
                            } : {}}
                            transition={{ 
                                duration: 0.8, 
                                delay: item.delay + 0.5,
                                ease: "backOut"
                            }}
                          />
                      </div>
                      <span className="timeline-card__time">{item.time}</span>
                      <motion.span 
                        className="timeline-card__text" 
                        initial={{ opacity: 0, x: -5 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6, delay: item.delay + 0.8 }}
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
    const [timeLeft, setTimeLeft] = useState(15);
    const [isResolved, setIsResolved] = useState(false);

    useEffect(() => {
        if (isResolved) return;

        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                const next = prev - 0.5;
                if (next <= 1) {
                    setIsResolved(true);
                    clearInterval(timer);
                    return 1;
                }
                return next;
            });
        }, 30000);

        return () => clearInterval(timer);
    }, [isResolved]);

    return (
        <div className="relief-card" role="region" aria-label={isResolved ? "Resolution confirmed" : "Relief credit active"}>
            <div className="relief-card__header">
                <h4 className="relief-card__title">
                    {isResolved ? "Resolution Confirmed" : "Relief Credit Active"}
                </h4>
                <div className={`tracker-card__badge ${isResolved ? 'tracker-card__badge--success' : 'tracker-card__badge--warning'}`}>
                    {isResolved ? 'Resolved' : 'Active'}
                </div>
            </div>
            <div className="relief-card__amount-block">
                <h2 className="relief-card__amount">₦50,000</h2>
                <p className="relief-card__label">
                    {isResolved ? "credited to your account" : "available to use now"}
                </p>
            </div>
            <div className="relief-card__footer">
                <p className="relief-card__footer-label">
                    {isResolved ? "Resolution point" : "Reversal expected in"}
                </p>
                <h3 className="relief-card__footer-val" aria-live="polite">
                    {isResolved ? "Just now" : `~${timeLeft} mins`}
                </h3>
            </div>
        </div>
    );
};

const FeaturesSection = () => {
  return (
    <>
      <motion.section className="banner" initial="hidden" whileInView="visible" viewport={viewportOptions} variants={fadeUp} aria-labelledby="banner-heading">
        <div className="container">
          <h2 id="banner-heading" className="banner__title">
            <span className="banner__title-light">Resolution in minutes.</span> <span className="banner__title-bold">Not days.</span>
          </h2>
          <p className="banner__desc">
            We step in the moment your transfer fails — escalating to banks, tracking across networks, and crediting you temporarily while we fight for your money.
          </p>
        </div>
      </motion.section>

      <motion.section className="problem" id="how-it-works" initial="hidden" whileInView="visible" viewport={viewportOptions} variants={fadeUp} aria-labelledby="problem-heading">
        <div className="container">
          <p className="section-tag section-tag--dark">THE PROBLEM</p>
          <h2 id="problem-heading" className="problem__title">
            <span className="problem__title-light">The future of Nigerian banking</span> <span className="problem__title-bold">is broken.</span>
          </h2>
          <p className="problem__desc">
            You send money. Your account is debited. The recipient gets nothing. And you're left on hold, waiting days, with zero visibility into what happened to your ₦.
          </p>
          <motion.div className="cards-grid" variants={staggerGrid} initial="hidden" whileInView="visible" viewport={viewportOptions} role="list" aria-label="Common transfer problems">
            <FeatureCard title="Debit Successful, Credit Pending" description="Your money leaves. It doesn't arrive." />
            <FeatureCard title="Days of Customer Care Hold" description="Endless waiting with no real answers." />
            <FeatureCard title="Reversals That Take Weeks" description="By the time it's back, the damage is done." />
          </motion.div>
        </div>
      </motion.section>

      <motion.section className="value-prop" id="features" initial="hidden" whileInView="visible" viewport={viewportOptions} variants={slideLeft} aria-labelledby="tracking-heading">
        <div className="container value-prop__content">
          <div className="value-prop__text">
            <p className="section-tag section-tag--gold">REAL-TIME TRACKING</p>
            <h2 id="tracking-heading" className="value-prop__title">
              <span className="value-prop__title-light">Instant visibility.</span>
              <span className="value-prop__title-bold">Total clarity.</span>
            </h2>
            <p className="value-prop__desc">
              Our system tracks your transfer across every payment network the moment it leaves your account. No more guessing. No more refreshing.
            </p>
          </div>
          <div className="value-prop__visual">
            <RealTimeTrackingCard />
          </div>
        </div>
      </motion.section>

      <motion.section className="value-prop value-prop--white" initial="hidden" whileInView="visible" viewport={viewportOptions} variants={slideRight} aria-labelledby="escalation-heading">
        <div className="container value-prop__content">
          <div className="value-prop__visual">
            <EscalationTimelineCard />
          </div>
          <div className="value-prop__text">
            <p className="section-tag section-tag--gold">SMART ESCALATION</p>
            <h2 id="escalation-heading" className="value-prop__title">
              <span className="value-prop__title-light">We don't wait.</span>
              <span className="value-prop__title-bold">We push.</span>
            </h2>
            <p className="value-prop__desc">
              The moment we detect a failure, we automatically escalate to your bank and payment processor — keeping you updated with clear, live status the whole way.
            </p>
          </div>
        </div>
      </motion.section>

      <motion.section className="value-prop" initial="hidden" whileInView="visible" viewport={viewportOptions} variants={slideLeft} aria-labelledby="relief-heading">
        <div className="container value-prop__content">
          <div className="value-prop__text">
            <p className="section-tag section-tag--gold">INSTANT RELIEF CREDIT</p>
            <h2 id="relief-heading" className="value-prop__title">
              <span className="value-prop__title-light">Your money,</span>
              <span className="value-prop__title-bold">before the reversal.</span>
            </h2>
            <p className="value-prop__desc">
              While we work on your resolution, we give you temporary access to the stuck funds. Because life doesn't pause for bank delays.
            </p>
          </div>
          <div className="value-prop__visual">
             <ReliefCreditCard />
          </div>
        </div>
      </motion.section>

      <motion.section className="why" initial="hidden" whileInView="visible" viewport={viewportOptions} variants={fadeUp} aria-labelledby="why-heading">
        <div className="container">
          <p className="section-tag text-gold">WHY TRANSFERSURE</p>
          <h2 id="why-heading" className="why__title">
            <span className="why__title-light">Your bank reacts slowly.</span> 
            <span className="why__title-bold">We act instantly.</span>
          </h2>
          
          <div className="why__grid" role="list" aria-label="Comparison between traditional banks and TransferSure">
            <div className="why__col" role="listitem">
              <h3 className="why__col-title">Traditional Banks</h3>
              <div className="why__item"><p className="why__item-text">Slow to respond</p></div>
              <div className="why__item"><p className="why__item-text">Vague status updates</p></div>
              <div className="why__item"><p className="why__item-text">Manual escalation</p></div>
              <div className="why__item"><p className="why__item-text">Days for reversals</p></div>
              <div className="why__item"><p className="why__item-text">You do all the chasing</p></div>
            </div>
            
            <div className="why__col why__col--highlight" role="listitem">
              <h3 className="why__col-title">TransferSure</h3>
              <div className="why__item"><p className="why__item-text">Instant detection</p></div>
              <div className="why__item"><p className="why__item-text">Real-time visibility</p></div>
              <div className="why__item"><p className="why__item-text">Automatic escalation</p></div>
              <div className="why__item"><p className="why__item-text">Minutes for resolution</p></div>
              <div className="why__item"><p className="why__item-text">We fight for your money</p></div>
            </div>
          </div>
        </div>
      </motion.section>
    </>
  );
};

export default FeaturesSection;
