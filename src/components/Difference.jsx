import {
  Activity,
  ArrowUpRight,
  HeartHandshake,
  KeyRound,
  Snowflake,
  Unlock,
  Users,
} from 'lucide-react';
import { DIFFERENTIATORS } from '../data/content';
import { ArrowButton, Eyebrow, LinesHeading, Reveal } from './UI';

const ICONS = {
  users: Users,
  snowflake: Snowflake,
  activity: Activity,
  unlock: Unlock,
  key: KeyRound,
  heart: HeartHandshake,
};

function handleSpotlight(event) {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`);
}

export default function Difference() {
  const coached = DIFFERENTIATORS[0];
  const recovery = DIFFERENTIATORS[1];
  const rest = DIFFERENTIATORS.slice(2, 5);
  const community = DIFFERENTIATORS[5];
  const CoachedIcon = ICONS[coached.icon];
  const CommunityIcon = ICONS[community.icon];

  return (
    <section className="section dark difference" id="difference">
      <div className="difference__glow" aria-hidden="true" />
      <div className="wrap">
        <div className="section-head section-head--split">
          <div>
            <Eyebrow index="02" light>
              Why Kinetic
            </Eyebrow>
            <LinesHeading
              className="display display--xl"
              lines={[
                'Everything you need.',
                <span className="serif" key="nothing">
                  Nothing you don&apos;t.
                </span>,
              ]}
            />
          </div>
          <Reveal className="section-head__aside" delay={0.1}>
            <p>
              Most gyms sell you access and hope you figure it out. We build a system around you,
              then make it a pleasure to show up.
            </p>
            <ArrowButton href="#membership" variant="outline">
              See memberships
            </ArrowButton>
          </Reveal>
        </div>

        <div className="diff-grid">
          <Reveal className="diff-cell diff-cell--wide" y={34}>
            <article className="diff-card diff-card--wide" onMouseMove={handleSpotlight}>
              <div className="diff-card__top">
                <span className="diff-icon" aria-hidden="true">
                  <CoachedIcon size={22} strokeWidth={1.8} />
                </span>
                <span className="diff-index">01 / 06</span>
              </div>

              <div className="diff-card__content">
                <h3 className="diff-card__title">
                  Coached, <span className="serif">never</span> crowded.
                </h3>
                <p className="diff-card__body">{coached.body}</p>
              </div>

              <div className="diff-card__visual">
                <div>
                  <span className="diff-card__accent">8 people. Max.</span>
                  <span className="diff-card__micro">Small groups · Big attention</span>
                </div>
                <div className="spot-dots" aria-hidden="true">
                  {Array.from({ length: 8 }).map((_, index) => (
                    <span
                      key={index}
                      className={index < 5 ? 'is-on' : ''}
                      style={{ '--i': index }}
                    />
                  ))}
                </div>
              </div>
            </article>
          </Reveal>

          <Reveal className="diff-cell diff-cell--image" y={34} delay={0.1}>
            <article className="diff-card diff-card--image" onMouseMove={handleSpotlight}>
              <div className="diff-card__bg" aria-hidden="true">
                <img src="/images/recovery.webp" alt="" loading="lazy" width="1184" height="880" />
              </div>
              <div className="diff-card__shade" aria-hidden="true" />
              <div className="diff-card__overlay">
                <div className="diff-card__top">
                  <span className="diff-pill">Recovery suite · Included</span>
                  <span className="diff-index diff-index--light">02 / 06</span>
                </div>
                <div>
                  <h3 className="diff-card__title diff-card__title--sm">
                    Recovery is <span className="serif">included.</span>
                  </h3>
                  <p className="diff-card__body diff-card__body--light">{recovery.body}</p>
                </div>
              </div>
            </article>
          </Reveal>

          {rest.map((item, index) => {
            const Icon = ICONS[item.icon];
            return (
              <Reveal className="diff-cell diff-cell--third" key={item.id} y={30} delay={0.06 * index}>
                <article className="diff-card diff-card--third" onMouseMove={handleSpotlight}>
                  <div className="diff-card__top">
                    <span className="diff-icon diff-icon--ghost" aria-hidden="true">
                      <Icon size={21} strokeWidth={1.7} />
                    </span>
                    <span className="diff-index">{item.index} / 06</span>
                  </div>
                  <div className="diff-card__content">
                    <h3 className="diff-card__title diff-card__title--xs">{item.title}</h3>
                    <p className="diff-card__body">{item.body}</p>
                  </div>
                  <ArrowUpRight className="diff-card__corner" size={20} strokeWidth={1.6} aria-hidden="true" />
                </article>
              </Reveal>
            );
          })}

          <Reveal className="diff-cell diff-cell--banner" y={30}>
            <article className="diff-card diff-card--banner" onMouseMove={handleSpotlight}>
              <div className="diff-card__top">
                <span className="diff-icon diff-icon--ghost" aria-hidden="true">
                  <CommunityIcon size={21} strokeWidth={1.7} />
                </span>
                <span className="diff-index">{community.index} / 06</span>
              </div>
              <div className="diff-banner__row">
                <h3 className="diff-card__title diff-card__title--xs">{community.title}</h3>
                <p className="diff-card__body">{community.body}</p>
                <div className="diff-banner__tags" aria-hidden="true">
                  <span>Run club</span>
                  <span>Socials</span>
                  <span>Workshops</span>
                  <span>Retreats</span>
                </div>
                <ArrowUpRight className="diff-banner__arrow" size={22} strokeWidth={1.6} aria-hidden="true" />
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
