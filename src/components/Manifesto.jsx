import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { HERO_STATS } from '../data/content';
import { Counter, Eyebrow, LinesHeading, Reveal } from './UI';

const EASE = [0.22, 1, 0.36, 1];
const mediaUp = {
  hidden: { clipPath: 'inset(0% 0% 100% 0%)' },
  show: {
    clipPath: 'inset(0% 0% 0% 0%)',
    transition: { duration: 1.05, ease: [0.76, 0, 0.24, 1] },
  },
};
const mediaDown = {
  hidden: { clipPath: 'inset(100% 0% 0% 0%)' },
  show: {
    clipPath: 'inset(0% 0% 0% 0%)',
    transition: { duration: 1.05, ease: [0.76, 0, 0.24, 1] },
  },
};
const pillReveal = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};

export default function Manifesto() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const mainImageY = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);
  const smallImageY = useTransform(scrollYProgress, [0, 1], ['7%', '-7%']);

  return (
    <section className="section light manifesto" id="about" ref={sectionRef}>
      <div className="wrap">
        <div className="manifesto__head">
          <div>
            <Eyebrow index="01">The club</Eyebrow>
            <LinesHeading
              className="display display--xl manifesto__title"
              lines={[
                'A gym should',
                <span className="serif" key="lift">
                  lift you up.
                </span>,
                'Not just literally.',
              ]}
            />
          </div>
          <Reveal className="manifesto__intro" delay={0.12}>
            <p>
              Kinetic is a boutique athletic club for people who want to feel stronger, move better
              and actually enjoy showing up. Three neighbourhoods. One obsessive standard.
            </p>
            <p>
              No mirrors full of influencers. No mystery contracts. Just great coaches, thoughtful
              spaces and a plan that meets you where you are.
            </p>
            <a className="text-link" href="#difference">
              See what makes us different
              <span aria-hidden="true">↘</span>
            </a>
          </Reveal>
        </div>

        <div className="manifesto__collage">
          <motion.div
            className="manifesto__main"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.15 } } }}
          >
            <motion.div className="manifesto__media" variants={mediaUp}>
              <motion.div className="img-kb" style={{ y: mainImageY }}>
                <img
                  src="/images/interior.webp"
                  alt="The bright SoHo gym floor with concrete, timber, black racks and morning light"
                  width="1184"
                  height="880"
                  loading="lazy"
                />
              </motion.div>
            </motion.div>
            <motion.span className="photo-pill" variants={pillReveal}>
              <span className="live-dot live-dot--dark" aria-hidden="true" />
              SoHo flagship · Strength floor
            </motion.span>
          </motion.div>

          <motion.div
            className="manifesto__small"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.15 } } }}
          >
            <motion.div className="manifesto__media" variants={mediaDown}>
              <motion.div className="img-kb img-kb--slow" style={{ y: smallImageY }}>
                <img
                  src="/images/coaching.webp"
                  alt="A coach pointing out hip position to a member setting up for a deadlift"
                  width="880"
                  height="1184"
                  loading="lazy"
                />
              </motion.div>
            </motion.div>
            <motion.span className="photo-pill photo-pill--bottom" variants={pillReveal}>
              Coaching, up close
            </motion.span>
          </motion.div>

          <motion.aside
            className="manifesto__card"
            initial={{ opacity: 0, y: 40, rotate: -7 }}
            whileInView={{ opacity: 1, y: 0, rotate: -3 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
          >
            <span className="manifesto__card-tag">Real results</span>
            <div className="manifesto__card-number">
              <Counter to={94} suffix="%" />
            </div>
            <p>of members say they feel stronger within their first 8 weeks.</p>
            <span className="manifesto__card-note">2025 member survey · n = 412</span>
          </motion.aside>
        </div>

        <div className="stats">
          {HERO_STATS.map((stat, index) => (
            <Reveal className="stat" key={stat.label} delay={index * 0.08}>
              <div className="stat__num">
                <Counter to={stat.to} decimals={stat.decimals} suffix={stat.suffix} />
              </div>
              <div className="stat__label">{stat.label}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
