
import { motion } from 'framer-motion';
import { Check, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Pricing.css';

const plans = [
  {
    name: 'Wash & Fold',
    price: '₹79',
    unit: 'per kg',
    description: 'Perfect for everyday laundry.',
    features: [
      'Professional washing',
      'Gentle fabric care',
      'Neat folding',
      'Quality checking'
    ]
  },
  {
    name: 'Premium Care',
    price: '₹149',
    unit: 'per item',
    description: 'Extra care for special garments.',
    features: [
      'Premium garment cleaning',
      'Fabric-specific treatment',
      'Careful finishing',
      'Quality inspection'
    ],
    popular: true
  },
  {
    name: 'Steam Ironing',
    price: '₹20',
    unit: 'per item',
    description: 'A crisp and polished finish.',
    features: [
      'Professional ironing',
      'Wrinkle removal',
      'Neat presentation',
      'Ready-to-wear finish'
    ]
  }
];

function Pricing() {
  return (
    <main className="pricing-page">
      <section className="pricing-hero">
        <span>OUR PRICING</span>
        <h1>Simple pricing.<br /><b>Exceptional care.</b></h1>
        <p>Choose the laundry care that works best for you.</p>
      </section>

      <section className="pricing-content">
        <div className="pricing-grid">
          {plans.map((plan, index) => (
            <motion.article
              className={`price-card ${plan.popular ? 'popular-plan' : ''}`}
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              whileHover={{ y: -8 }}
            >
              {plan.popular && (
                <div className="popular-label">MOST POPULAR</div>
              )}

              <h2>{plan.name}</h2>
              <p className="plan-description">{plan.description}</p>

              <div className="plan-price">
                {plan.price}
                <span> / {plan.unit}</span>
              </div>

              <div className="plan-divider" />

              <div className="plan-features">
                {plan.features.map(feature => (
                  <div key={feature}>
                    <Check size={17} />
                    {feature}
                  </div>
                ))}
              </div>

              <Link to="/booking" className="plan-button">
                Choose Plan <ArrowUpRight size={18} />
              </Link>
            </motion.article>
          ))}
        </div>

        <p className="pricing-disclaimer">
          * Displayed rates are sample prices and will be updated
          according to the actual SNOW LAUNDRY service price list.
        </p>
      </section>
    </main>
  );
}

export default Pricing;
