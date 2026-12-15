import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/content';

export default function Navbar({ onBook, loading }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (value) => {
    setScrolled(value > 36);
    if (value < 320) setActive('');
  });

  useEffect(() => {
    const sections = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-42% 0px -52% 0px', threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.body.classList.add('menu-open');
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('menu-open');
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const handleBook = () => {
    setOpen(false);
    onBook();
  };

  return (
    <>
      <motion.header
        className={`nav ${scrolled || open ? 'nav--solid' : ''}`}
        initial={{ y: -90, opacity: 0 }}
        animate={{ y: loading ? -90 : 0, opacity: loading ? 0 : 1 }}
        transition={{ duration: 0.7, delay: loading ? 0 : 0.1, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="nav__inner wrap">
          <a className="brand" href="#top" aria-label="Kinetic — back to top" onClick={() => setOpen(false)}>
            KINETIC<span className="brand__dot">.</span>
          </a>

          <nav className="nav__links" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`nav__link ${active === link.id ? 'is-active' : ''}`}
                onClick={() => setActive(link.id)}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="nav__actions">
            <button type="button" className="btn btn--primary btn--sm nav__cta" onClick={handleBook}>
              <span className="btn__label">Book a session</span>
              <span className="btn__icon" aria-hidden="true">
                <svg viewBox="0 0 20 20" fill="none">
                  <path d="M4.5 15.5 15.5 4.5M6.5 4.5h9v9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </button>
            <button
              type="button"
              className="nav__burger"
              onClick={() => setOpen((value) => !value)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? <X size={22} strokeWidth={1.8} /> : <Menu size={22} strokeWidth={1.8} />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="mobile-menu"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="mobile-menu__ghost" aria-hidden="true">
              KINETIC
            </div>
            <div className="mobile-menu__inner wrap">
              <nav className="mobile-menu__nav" aria-label="Mobile">
                {NAV_LINKS.map((link, index) => (
                  <motion.a
                    key={link.id}
                    href={`#${link.id}`}
                    className="mobile-menu__link"
                    onClick={() => setOpen(false)}
                    initial={{ y: 44, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.65, delay: 0.14 + index * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <span className="mobile-menu__num">0{index + 1}</span>
                    <span>{link.label}</span>
                    <span className="mobile-menu__arrow" aria-hidden="true">
                      ↗
                    </span>
                  </motion.a>
                ))}
              </nav>

              <motion.div
                className="mobile-menu__footer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.48 }}
              >
                <button type="button" className="btn btn--primary btn--lg" onClick={handleBook}>
                  <span className="btn__label">Book a free session</span>
                  <span className="btn__icon" aria-hidden="true">
                    <svg viewBox="0 0 20 20" fill="none">
                      <path d="M4.5 15.5 15.5 4.5M6.5 4.5h9v9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </button>
                <div className="mobile-menu__contact">
                  <a href="mailto:hello@kinetic.club">hello@kinetic.club</a>
                  <a href="tel:+12125550148">(212) 555-0148</a>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
