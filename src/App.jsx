import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Manifesto from './components/Manifesto';
import Difference from './components/Difference';
import Experience from './components/Experience';
import Locations from './components/Locations';
import Membership from './components/Membership';
import Booking from './components/Booking';
import Footer from './components/Footer';
import { Cursor, Preloader } from './components/UI';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [preset, setPreset] = useState(null);
  const { scrollYProgress } = useScroll();
  const progressScale = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 28,
    restDelta: 0.001,
  });

  const finishLoading = useCallback(() => setLoading(false), []);

  useEffect(() => {
    document.body.classList.toggle('is-loading', loading);
    return () => document.body.classList.remove('is-loading');
  }, [loading]);

  const openBooking = useCallback((patch = {}) => {
    setPreset({ ...patch, nonce: Date.now() });
    window.requestAnimationFrame(() => {
      document.getElementById('book')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }, []);

  const bookIntro = useCallback(
    () =>
      openBooking({
        interest: 'Free intro & gym tour',
        session: 'Free intro & gym tour',
      }),
    [openBooking],
  );

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{loading && <Preloader onDone={finishLoading} />}</AnimatePresence>

      <Cursor />
      <motion.div
        className="scroll-progress"
        style={{ scaleX: progressScale }}
        aria-hidden="true"
      />

      <Navbar onBook={bookIntro} loading={loading} />

      <main>
        <Hero onBook={bookIntro} />
        <Marquee />
        <Manifesto />
        <Difference />
        <Experience onBook={openBooking} />
        <Locations onBook={openBooking} />
        <Membership onBook={openBooking} />
        <Booking preset={preset} />
      </main>

      <Footer onBook={bookIntro} />
    </MotionConfig>
  );
}
