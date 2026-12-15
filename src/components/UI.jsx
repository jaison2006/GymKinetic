import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1];

/* ------------------------------------------------------------------ */
/*  Text primitives                                                    */
/* ------------------------------------------------------------------ */

export function Reveal({
  children,
  delay = 0,
  y = 28,
  className = '',
  once = true,
  amount = 0.2,
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount, margin: '0px 0px -7% 0px' }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Masked, line-by-line heading reveal.
 * Pass an array of lines. Each line can be a string or JSX.
 */
export function LinesHeading({ lines, className = '', as = 'h2', delay = 0 }) {
  const Tag = motion[as];
  return (
    <Tag
      className={`lines-heading ${className}`}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.35, margin: '0px 0px -6% 0px' }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: 0.085, delayChildren: delay } },
      }}
    >
      {lines.map((line, index) => (
        <span className="line-mask" key={index}>
          <motion.span
            className="line-inner"
            variants={{
              hidden: { y: '112%' },
              show: { y: '0%', transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

export function Counter({ to, decimals = 0, suffix = '', prefix = '', duration = 1600 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-12% 0px' });
  const reduce = useReducedMotion();
  const [value, setValue] = useState(reduce ? to : 0);

  useEffect(() => {
    if (!inView) return undefined;
    if (reduce) {
      setValue(to);
      return undefined;
    }
    let raf;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 4);
      setValue(to * eased);
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, reduce, duration]);

  const shown =
    decimals > 0
      ? value.toFixed(decimals)
      : Math.round(value).toLocaleString('en-US');

  return (
    <span ref={ref}>
      {prefix}
      {shown}
      {suffix}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/*  Buttons                                                            */
/* ------------------------------------------------------------------ */

export function ArrowButton({
  children,
  onClick,
  href,
  variant = 'primary',
  className = '',
  type = 'button',
  ariaLabel,
}) {
  const classes = `btn btn--${variant} ${className}`.trim();
  const inner = (
    <>
      <span className="btn__label">{children}</span>
      <span className="btn__icon" aria-hidden="true">
        <svg viewBox="0 0 20 20" fill="none">
          <path d="M4.5 15.5 15.5 4.5M6.5 4.5h9v9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </>
  );

  if (href) {
    return (
      <a className={classes} href={href} aria-label={ariaLabel}>
        {inner}
      </a>
    );
  }
  return (
    <button className={classes} type={type} onClick={onClick} aria-label={ariaLabel}>
      {inner}
    </button>
  );
}

/* ------------------------------------------------------------------ */
/*  Preloader                                                          */
/* ------------------------------------------------------------------ */

export function Preloader({ onDone }) {
  const reduce = useReducedMotion();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (reduce) {
      onDone();
      return undefined;
    }
    let raf;
    let timer;
    const start = performance.now();
    const duration = 1050;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      setProgress(Math.round(p * 100));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        timer = setTimeout(onDone, 240);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
    };
  }, [onDone, reduce]);

  return (
    <motion.div
      className="preloader"
      aria-hidden="true"
      exit={{ y: '-100%' }}
      transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="preloader__top">
        <span className="preloader__kicker">Athletic club · New York</span>
        <span className="preloader__kicker">Est. 2018</span>
      </div>
      <div className="preloader__word" aria-label="Kinetic">
        {'KINETIC'.split('').map((letter, i) => (
          <motion.span
            key={i}
            initial={{ y: '110%' }}
            animate={{ y: '0%' }}
            transition={{ duration: 0.8, delay: 0.06 * i, ease: [0.22, 1, 0.36, 1] }}
          >
            {letter}
          </motion.span>
        ))}
      </div>
      <div className="preloader__bottom">
        <span>Loading your next move</span>
        <span className="preloader__count">{String(progress).padStart(3, '0')}%</span>
      </div>
      <div className="preloader__bar">
        <span style={{ transform: `scaleX(${progress / 100})` }} />
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Custom cursor (desktop, fine pointer only)                         */
/* ------------------------------------------------------------------ */

export function Cursor() {
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [hidden, setHidden] = useState(true);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 420, damping: 38, mass: 0.35 });
  const ringY = useSpring(y, { stiffness: 420, damping: 38, mass: 0.35 });
  const dotX = useSpring(x, { stiffness: 1100, damping: 55, mass: 0.2 });
  const dotY = useSpring(y, { stiffness: 1100, damping: 55, mass: 0.2 });

  useEffect(() => {
    if (reduce) return undefined;
    const fine = window.matchMedia('(pointer: fine)').matches;
    if (!fine) return undefined;
    setEnabled(true);
    document.body.classList.add('has-cursor');

    const onMove = (event) => {
      x.set(event.clientX);
      y.set(event.clientY);
    };
    const onOver = (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const field = target.closest('input, textarea, select');
      const interactive = target.closest('a, button, [data-cursor]');
      setHidden(Boolean(field));
      setHovering(Boolean(interactive) && !field);
    };
    const onLeave = () => setHidden(true);
    const onEnter = () => setHidden(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseover', onOver, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);
    document.documentElement.addEventListener('mouseenter', onEnter);

    return () => {
      document.body.classList.remove('has-cursor');
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      document.documentElement.removeEventListener('mouseenter', onEnter);
    };
  }, [reduce, x, y]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        className="cursor-ring"
        style={{ x: ringX, y: ringY }}
        animate={{
          scale: hovering ? 1.9 : 1,
          opacity: hidden ? 0 : 1,
          backgroundColor: hovering ? 'rgba(215, 242, 91, 0.9)' : 'rgba(215, 242, 91, 0)',
        }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
      />
      <motion.div
        className="cursor-dot"
        style={{ x: dotX, y: dotY }}
        animate={{ opacity: hidden ? 0 : 1, scale: hovering ? 0.4 : 1 }}
        transition={{ duration: 0.2 }}
      />
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  Section label                                                      */
/* ------------------------------------------------------------------ */

export function Eyebrow({ index, children, light = false }) {
  return (
    <div className={`eyebrow ${light ? 'eyebrow--light' : ''}`}>
      {index && <span className="eyebrow__index">{index}</span>}
      <span className="eyebrow__line" aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}

