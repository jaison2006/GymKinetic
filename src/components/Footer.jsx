import { ArrowUp } from 'lucide-react';
import { CLUBS } from '../data/content';

export default function Footer({ onBook }) {
  const backToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__top">
          <div className="footer__brand-col">
            <a className="brand brand--footer" href="#top" aria-label="Kinetic — back to top">
              KINETIC<span className="brand__dot">.</span>
            </a>
            <p>
              Strength, conditioning and recovery for people who move with intent. Three clubs. One
              standard.
            </p>
            <div className="footer__socials">
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
                Instagram <span aria-hidden="true">↗</span>
              </a>
              <a href="https://www.strava.com/" target="_blank" rel="noreferrer">
                Strava <span aria-hidden="true">↗</span>
              </a>
              <a href="https://www.tiktok.com/" target="_blank" rel="noreferrer">
                TikTok <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <div className="footer__cols">
            <div>
              <h4>Explore</h4>
              <a href="#about">The club</a>
              <a href="#difference">Why Kinetic</a>
              <a href="#experience">Ways to train</a>
              <a href="#membership">Membership</a>
            </div>
            <div>
              <h4>Clubs</h4>
              {CLUBS.map((club) => (
                <a key={club.id} href="#locations">
                  {club.name}
                </a>
              ))}
            </div>
            <div>
              <h4>Say hello</h4>
              <a href="mailto:hello@kinetic.club">hello@kinetic.club</a>
              <a href="tel:+12125550148">(212) 555-0148</a>
              <span className="footer__static">Mon–Fri, 8am–8pm</span>
            </div>
          </div>
        </div>

        <div className="footer__cta">
          <div>
            <span className="footer__cta-kicker">Ready when you are</span>
            <p className="footer__cta-title display">
              Your first session is <span className="serif">on us.</span>
            </p>
          </div>
          <button type="button" className="btn btn--primary btn--lg" onClick={onBook}>
            <span className="btn__label">Book a free session</span>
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
        </div>

        <div className="footer__word" aria-hidden="true">
          KINETIC<span>.</span>
        </div>

        <div className="footer__legal">
          <span>© 2026 Kinetic Athletic Club. All rights reserved.</span>
          <span className="footer__made">Made to move in New York.</span>
          <button type="button" className="footer__top-btn" onClick={backToTop}>
            <ArrowUp size={15} strokeWidth={1.8} aria-hidden="true" />
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
