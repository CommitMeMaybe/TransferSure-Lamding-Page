import { motion } from 'framer-motion';
import { fadeUp, staggerGrid, itemVariant, viewportOptions } from '../utils/animations';

const pricingPlans = [
  {
    name: 'Free',
    price: '₦0',
    period: 'forever',
    description: 'Perfect for occasional users',
    features: [
      'Track up to 5 transfers/month',
      'Basic status updates',
      'Email notifications',
      'Standard resolution time'
    ],
    cta: 'Get Started',
    highlighted: false
  },
  {
    name: 'Pro',
    price: '₦1,500',
    period: '/month',
    description: 'For frequent senders who need peace of mind',
    features: [
      'Unlimited transfer tracking',
      'Real-time push notifications',
      'Priority escalation',
      '15-minute resolution SLA',
      'Relief credit up to ₦500,000'
    ],
    cta: 'Start Free Trial',
    highlighted: true
  },
  {
    name: 'Business',
    price: 'Custom',
    period: '',
    description: 'For businesses with high transaction volumes',
    features: [
      'Everything in Pro',
      'API access',
      'Dedicated support manager',
      'Custom SLAs',
      'White-label options',
      'Bulk transfer monitoring'
    ],
    cta: 'Contact Sales',
    highlighted: false
  }
];

const PricingCard = ({ plan }) => (
  <motion.div 
    className={`pricing-card ${plan.highlighted ? 'pricing-card--highlighted' : ''}`}
    variants={itemVariant}
    initial="hidden"
    whileInView="visible"
    viewport={viewportOptions}
  >
    {plan.highlighted && <span className="pricing-card__badge">Most Popular</span>}
    <h3 className="pricing-card__name">{plan.name}</h3>
    <div className="pricing-card__price">
      <span className="pricing-card__amount">{plan.price}</span>
      {plan.period && <span className="pricing-card__period">{plan.period}</span>}
    </div>
    <p className="pricing-card__desc">{plan.description}</p>
    <ul className="pricing-card__features" role="list">
      {plan.features.map((feature, i) => (
        <li key={i} className="pricing-card__feature">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          {feature}
        </li>
      ))}
    </ul>
    <button 
      className={`pricing-card__cta ${plan.highlighted ? 'btn btn--accent' : 'btn btn--outline'}`}
      aria-label={`Choose ${plan.name} plan`}
    >
      {plan.cta}
    </button>
  </motion.div>
);

const PricingSection = () => {
  return (
    <section className="pricing" id="pricing" aria-labelledby="pricing-heading">
      <div className="container">
        <motion.div 
          className="pricing__header"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          variants={fadeUp}
        >
          <p className="section-tag section-tag--gold">TRANSPARENT PRICING</p>
          <h2 id="pricing-heading" className="pricing__title">
            <span className="pricing__title-light">Protection plans that</span>
            <span className="pricing__title-bold">make sense.</span>
          </h2>
          <p className="pricing__subtitle">
            No hidden fees. No long-term contracts. Pay only for what you need.
          </p>
        </motion.div>

        <motion.div 
          className="pricing__grid"
          variants={staggerGrid}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
        >
          {pricingPlans.map((plan) => (
            <PricingCard key={plan.name} plan={plan} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default PricingSection;
