import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Star } from 'lucide-react';
import { ArrowButton } from './UI';

const EASE = [0.22, 1, 0.36, 1];
const AVATARS = [
  { initials: 'JM', className: 'avatar--1' },
  { initials: 'AK', className: 'avatar--2' },
  { initials: 'SR', className: 'avatar--3' },
  { initials: 'TL', className: 'avatar--4' },
];

export default function Hero({ onBook }) {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], ['-2%', '11%']);
  const copyY = useTransform(scrollYProgress, [0, 1], ['0%', '-7%']);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

  return (
    <section className="hero" id="top" ref={sectionRef}>
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__glow" />
        <div className="hero__grid-lines" />
      </div>
      <div className="hero__ghost" aria-hidden="true">
        KINETIC
      </div>

      <div className="hero__inner wrap">
        <motion.div className="hero__copy" style={{ y: copyY, opacity: copyOpacity }}>
          <motion.div
            className="hero__kicker"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35, ease: EASE }}
          >
            <span className="live-dot" aria-hidden="true" />
            <span>New York&apos;s boutique athletic club</span>
            <span className="hero__kicker-rule" aria-hidden="true" />
            <span className="hero__kicker-muted">Est. 2018</span>
          </motion.div>

          <h1 className="hero__title" aria-label="Move with intent.">
            <span className="hero__line">
              <motion.span
                initial={{ y: '114%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.95, delay: 0.42, ease: EASE }}
              >
                Move
              </motion.span>
            </span>
            <span className="hero__line hero__line--outline">
              <motion.span
                initial={{ y: '114%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.95, delay: 0.53, ease: EASE }}
              >
                With
              </motion.span>
            </span>
            <span className="hero__line hero__line--serif">
              <motion.span
                initial={{ y: '114%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.95, delay: 0.64, ease: EASE }}
              >
                intent<span className="hero__dot">.</span>
              </motion.span>
            </span>
          </h1>

          <motion.p
            className="hero__lede"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.86, ease: EASE }}
          >
            Strength, conditioning and recovery under one roof. Classes capped at eight. Coaches who
            know your name. A club that makes you want to show up.
          </motion.p>

          <motion.div
            className="hero__actions"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.98, ease: EASE }}
          >
            <ArrowButton onClick={onBook} variant="primary" className="btn--lg">
              Book a free session
            </ArrowButton>
            <a className="btn btn--ghost btn--lg" href="#about">
              <span className="btn__label">Explore the club</span>
              <span className="btn__icon" aria-hidden="true">
                <ArrowDown size={18} strokeWidth={1.8} />
              </span>
            </a>
          </motion.div>

          <motion.div
            className="hero__trust"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1, ease: EASE }}
          >
            <div className="avatars" aria-hidden="true">
              {AVATARS.map((avatar) => (
                <span key={avatar.initials} className={`avatar ${avatar.className}`}>
                  {avatar.initials}
                </span>
              ))}
              <span className="avatar avatar--more">2k+</span>
            </div>
            <div className="hero__trust-text">
              <span className="stars" aria-label="Rated 4.9 out of 5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={13} fill="currentColor" strokeWidth={0} aria-hidden="true" />
                ))}
                <b>4.9</b>
              </span>
              <span>Loved by 2,000+ members across NYC</span>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, y: 44 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.05, delay: 0.45, ease: EASE }}
        >
          <div className="hero__frame" aria-hidden="true" />
          <div className="hero__photo">
            <motion.div className="img-kb img-kb--hero" style={{ y: photoY }}>
              <img
                src="/images/hero.webp"
                alt="Athlete training with a kettlebell in a dark gym with a lime-green light behind her"
                width="880"
                height="1184"
                fetchPriority="high"
              />
            </motion.div>
            <div className="hero__photo-shade" aria-hidden="true" />
          </div>

          <div className="hero__tag">
            <span className="live-dot live-dot--dark" aria-hidden="true" />
            SoHo · Flagship
          </div>

          <div className="spin-badge" aria-hidden="true">
            <svg viewBox="0 0 132 132" className="spin-badge__ring">
              <defs>
                <path
                  id="badge-circle"
                  d="M66,66 m-47,0 a47,47 0 1,1 94,0 a47,47 0 1,1 -94,0"
                />
              </defs>
              <text>
                <textPath href="#badge-circle" startOffset="0">
                  TRAIN · RECOVER · REPEAT · SHOW UP ·
                </textPath>
              </text>
            </svg>
            <span className="spin-badge__core">
              <ArrowUpRight size={24} strokeWidth={1.8} />
            </span>
          </div>

          <motion.div
            className="hero__next"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <div className="hero__next-top">
              <span className="live-dot" aria-hidden="true" />
              Up next · Today
            </div>
            <div className="hero__next-title">Strength Foundations</div>
            <div className="hero__next-meta">
              <span>6:30 PM</span>
              <span>3 of 8 spots left</span>
            </div>
            <div className="hero__next-bar" aria-hidden="true">
              <span />
            </div>
          </motion.div>
        </motion.div>
      </div>

      <div className="hero__scroll" aria-hidden="true">
        <span>Scroll to move</span>
        <span className="hero__scroll-line" />
      </div>
    </section>
  );
}
