import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { fadeUp, viewportOptions } from '../utils/animations';

const faqData = [
  {
    question: 'Is my bank account safe to connect?',
    answer: 'Yes. We use secure, read-only integrations — we can never move or access your funds. Our security follows bank-grade encryption standards and we are CBN compliant.'
  },
  {
    question: 'What happens when my transfer fails?',
    answer: 'We detect it instantly, begin automatic escalation to your bank and payment processor, and keep you updated with clear, live status the whole way. No more refreshing, no more guessing.'
  },
  {
    question: 'How fast are most resolutions?',
    answer: 'Most transfers are resolved within minutes to a few hours — not the days banks typically take. Pro users get priority escalation with a 15-minute resolution SLA.'
  },
  {
    question: 'Which Nigerian banks do you support?',
    answer: 'We support all major banks and fintech platforms including GTB, Access, First Bank, UBA, Opay, Palmpay, Kuda, Mono, and more. We are continuously adding support for new institutions.'
  },
  {
    question: 'What is the relief credit and how does it work?',
    answer: "While your reversal is processing, we provide temporary fund access so your daily life isn't disrupted. Pro users get relief credit up to ₦500,000 credited instantly to their account."
  },
  {
    question: 'Can I cancel my subscription anytime?',
    answer: 'Absolutely. There are no long-term contracts. You can cancel your subscription at any time, and you\'ll continue to have access until the end of your billing period.'
  }
];

const FAQItem = ({ item, index }) => {
  const [isOpen, setIsOpen] = useState(false);
  const uniqueId = `faq-${index}`;

  return (
    <motion.div 
      className="faq__item"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOptions}
    >
      <h3>
        <button 
          className="faq__question"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-controls={uniqueId}
          id={`${uniqueId}-button`}
        >
          <span>{item.question}</span>
          <motion.svg 
            width="24" 
            height="24" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.2 }}
            aria-hidden="true"
          >
            <polyline points="6 9 12 15 18 9"></polyline>
          </motion.svg>
        </button>
      </h3>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id={uniqueId}
            role="region"
            aria-labelledby={`${uniqueId}-button`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            <p className="faq__answer">{item.answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const FAQSection = () => {
  return (
    <section className="faq" id="faq" aria-labelledby="faq-heading">
      <div className="container faq__container">
        <motion.div
          className="faq__header"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          variants={fadeUp}
        >
          <p className="section-tag section-tag--gold">A FEW THINGS YOU MIGHT BE WONDERING</p>
          <h2 id="faq-heading" className="faq__title">
            <span className="faq__title-light">Questions?</span>
            <span className="faq__title-bold">Answered.</span>
          </h2>
        </motion.div>
        
        <div className="faq__list" role="list">
          {faqData.map((item, index) => (
            <FAQItem key={index} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
