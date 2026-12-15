import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { TRAINING } from '../data/content';
import { ArrowButton, Eyebrow, LinesHeading, Reveal } from './UI';

export default function Experience({ onBook }) {
  const [activeId, setActiveId] = useState(TRAINING[0].id);
  const active = TRAINING.find((item) => item.id === activeId) ?? TRAINING[0];

  return (
    <section className="section light experience" id="experience">
      <div className="wrap">
        <div className="section-head section-head--split">
          <div>
            <Eyebrow index="03">Find your move</Eyebrow>
            <LinesHeading
              className="display display--xl"
              lines={[
                'However you move,',
                <span className="serif" key="lane">
                  we have a lane.
                </span>,
              ]}
            />
          </div>
          <Reveal className="section-head__aside" delay={0.1}>
            <p>
              Five ways to train. One coaching philosophy: move well, get strong, recover on
              purpose. Pick a lane, or mix them all.
            </p>
          </Reveal>
        </div>

        <div className="exp-grid">
          <Reveal className="exp-visual-wrap" y={30}>
            <div className="exp-visual">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active.id}
                  className="exp-image"
                  initial={{ clipPath: 'inset(0 0 0 100%)', scale: 1.06 }}
                  animate={{ clipPath: 'inset(0 0 0 0%)', scale: 1 }}
                  exit={{ opacity: 0, scale: 1.03 }}
                  transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
                >
                  <img src={active.image} alt={active.imageAlt} loading="lazy" width="1184" height="880" />
                </motion.div>
              </AnimatePresence>

              <div className="exp-visual__shade" aria-hidden="true" />

              <div className="exp-visual__top">
                <span className="photo-pill">
                  <span className="live-dot live-dot--dark" aria-hidden="true" />
                  Kinetic method
                </span>
                <span className="exp-count">
                  {active.index} <i>/ 05</i>
                </span>
              </div>

              <div className="exp-visual__bottom">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={active.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.45, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <span className="exp-visual__tag">Session {active.index}</span>
                    <p className="exp-visual__tagline serif">{active.tagline}</p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </Reveal>

          <div className="exp-list">
            {TRAINING.map((item) => {
              const isActive = item.id === active.id;
              return (
                <div className={`exp-item ${isActive ? 'is-active' : ''}`} key={item.id}>
                  <button
                    type="button"
                    className="exp-trigger"
                    onClick={() => setActiveId(item.id)}
                    aria-expanded={isActive}
                    aria-controls={`exp-panel-${item.id}`}
                  >
                    <span className="exp-trigger__num">{item.index}</span>
                    <span className="exp-trigger__name">{item.name}</span>
                    <span className="exp-trigger__icon" aria-hidden="true">
                      {isActive ? <span className="exp-minus" /> : <span className="exp-plus" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        id={`exp-panel-${item.id}`}
                        className="exp-body-wrap"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <div className="exp-body">
                          <p className="exp-desc">{item.description}</p>
                          <ul className="exp-highlights">
                            {item.highlights.map((highlight) => (
                              <li key={highlight}>{highlight}</li>
                            ))}
                          </ul>
                          <div className="exp-meta">
                            {item.meta.map((meta) => (
                              <div key={meta.label}>
                                <span className="exp-meta__value">{meta.value}</span>
                                <span className="exp-meta__label">{meta.label}</span>
                              </div>
                            ))}
                          </div>
                          <ArrowButton
                            variant="primary"
                            className="exp-cta"
                            onClick={() => onBook({ session: item.name, interest: 'Free intro & gym tour' })}
                          >
                            Book {item.name}
                          </ArrowButton>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        <Reveal className="exp-foot" delay={0.05}>
          <span>Not sure where to start?</span>
          <button
            type="button"
            className="text-link text-link--button"
            onClick={() => onBook({ session: 'Free intro & gym tour', interest: 'Free intro & gym tour' })}
          >
            Book a free intro and we&apos;ll match you to a coach
            <span aria-hidden="true">↗</span>
          </button>
        </Reveal>
      </div>
    </section>
  );
}
