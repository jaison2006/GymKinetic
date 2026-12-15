import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Sparkles } from 'lucide-react';
import { JOINING_BONUSES, PLANS } from '../data/content';
import { Eyebrow, LinesHeading, Reveal } from './UI';

const PERIODS = [
  { id: 'monthly', label: 'Monthly' },
  { id: 'annual', label: 'Annual' },
];

export default function Membership({ onBook }) {
  const [billing, setBilling] = useState('monthly');

  return (
    <section className="section membership" id="membership">
      <div className="membership__decor" aria-hidden="true">
        KINETIC
      </div>

      <div className="wrap membership__inner">
        <div className="membership__head">
          <div>
            <Eyebrow index="05">Membership</Eyebrow>
            <LinesHeading
              className="display display--xl"
              lines={[
                'Join the club.',
                <span className="serif" key="feel">
                  Feel the difference.
                </span>,
              ]}
            />
          </div>

          <Reveal className="bonus-card" delay={0.12} y={28}>
            <div className="bonus-card__top">
              <span className="bonus-card__pill">
                <Sparkles size={13} strokeWidth={2} aria-hidden="true" />
                Joining bonus · Worth $245
              </span>
              <span className="bonus-card__note">This month only</span>
            </div>
            <h3 className="bonus-card__title">
              Claim it the day <span className="serif">you join.</span>
            </h3>
            <ul className="bonus-list">
              {JOINING_BONUSES.map((bonus) => (
                <li key={bonus.title}>
                  <span className="bonus-check" aria-hidden="true">
                    <Check size={13} strokeWidth={2.6} />
                  </span>
                  <div>
                    <strong>{bonus.title}</strong>
                    <span>{bonus.detail}</span>
                  </div>
                </li>
              ))}
            </ul>
            <p className="bonus-card__foot">
              Plus 15% off 1:1 coaching for your first three months.
            </p>
          </Reveal>
        </div>

        <div className="billing-row">
          <div>
            <span className="billing-row__label">Simple monthly plans</span>
            <span className="billing-row__sub">Freeze or cancel anytime after 30 days.</span>
          </div>
          <div className="billing-toggle" role="group" aria-label="Billing period">
            {PERIODS.map((period) => (
              <button
                key={period.id}
                type="button"
                className={billing === period.id ? 'is-active' : ''}
                aria-pressed={billing === period.id}
                onClick={() => setBilling(period.id)}
              >
                {billing === period.id && (
                  <motion.span
                    layoutId="billing-pill"
                    className="billing-toggle__pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="billing-toggle__text">
                  {period.label}
                  {period.id === 'annual' && <em>Save 15%</em>}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="plans-grid">
          {PLANS.map((plan, index) => (
            <Reveal key={plan.id} className="plan-cell" delay={index * 0.08} y={32}>
              <article className={`plan ${plan.featured ? 'plan--featured' : ''}`}>
                {plan.featured && <span className="plan__tag">Most popular</span>}

                <div className="plan__head">
                  <h3 className="plan__name">{plan.name}</h3>
                  <p className="plan__tagline">{plan.tagline}</p>
                </div>

                <div className="plan__price">
                  <span className="plan__currency">$</span>
                  <span className="plan__amount-wrap">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={billing}
                        className="plan__amount"
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -20, opacity: 0 }}
                        transition={{ duration: 0.26, ease: 'easeOut' }}
                      >
                        {billing === 'monthly' ? plan.monthly : plan.annual}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                  <span className="plan__period">/month</span>
                </div>
                <p className="plan__billing">
                  {billing === 'monthly'
                    ? 'Billed monthly · no joining fee'
                    : 'Billed annually · save 15%'}
                </p>

                <ul className="plan__features">
                  {plan.features.map((feature) => (
                    <li key={feature}>
                      <span className="plan__check" aria-hidden="true">
                        <Check size={12} strokeWidth={2.8} />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  className={`btn plan__cta ${plan.featured ? 'btn--primary' : 'btn--dark'}`}
                  onClick={() =>
                    onBook({
                      interest: `${plan.name} membership`,
                      session: 'Free intro & gym tour',
                    })
                  }
                >
                  <span className="btn__label">{plan.cta}</span>
                  <span className="btn__icon" aria-hidden="true">
                    <svg viewBox="0 0 20 20" fill="none">
                      <path
                        d="M4.5 15.5 15.5 4.5M6.5 4.5h9v9"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </button>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="membership__fine" delay={0.05}>
          <span>
            Every plan includes the Kinetic app, towel service and a 7-day satisfaction promise.
          </span>
          <span>Prices in USD.</span>
        </Reveal>
      </div>
    </section>
  );
}
