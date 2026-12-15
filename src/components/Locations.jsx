import { useEffect, useState } from 'react';
import { ArrowUpRight, Clock, MapPin } from 'lucide-react';
import { CLUBS } from '../data/content';
import { Eyebrow, LinesHeading, Reveal } from './UI';

function formatHour(hourValue) {
  const whole = Math.floor(hourValue);
  const minutes = Math.round((hourValue - whole) * 60);
  const suffix = whole >= 12 ? 'PM' : 'AM';
  const hour12 = whole % 12 === 0 ? 12 : whole % 12;
  return minutes
    ? `${hour12}:${String(minutes).padStart(2, '0')} ${suffix}`
    : `${hour12} ${suffix}`;
}

function getClubStatus(club) {
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/New_York',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    }).formatToParts(new Date());
    const map = Object.fromEntries(parts.map((part) => [part.type, part.value]));
    const hour = Number(map.hour) % 24;
    const time = hour + Number(map.minute) / 60;
    const isWeekend = map.weekday === 'Sat' || map.weekday === 'Sun';
    const [openAt, closeAt] = isWeekend ? club.weekend : club.weekdays;
    const open = time >= openAt && time < closeAt;

    let detail;
    if (open) {
      detail = `closes ${formatHour(closeAt)}`;
    } else if (time < openAt) {
      detail = `opens ${formatHour(openAt)}`;
    } else {
      const next = isWeekend ? club.weekdays : club.weekend;
      detail = `opens ${formatHour(next[0])} tomorrow`;
    }
    return { open, label: open ? 'Open now' : 'Closed now', detail };
  } catch {
    return { open: true, label: 'Open today', detail: 'see hours' };
  }
}

export default function Locations({ onBook }) {
  const [, setClock] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => setClock((value) => value + 1), 60000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="section light sand locations" id="locations">
      <div className="wrap">
        <div className="section-head section-head--split">
          <div>
            <Eyebrow index="04">Our clubs</Eyebrow>
            <LinesHeading
              className="display display--xl"
              lines={[
                'Three clubs.',
                <span className="serif" key="one-standard">
                  One standard.
                </span>,
              ]}
            />
          </div>
          <Reveal className="section-head__aside" delay={0.1}>
            <p>
              Each club has its own personality and the same obsessive standard. Pick the one
              closest to you — or train at all three.
            </p>
            <span className="locations__note">Open 7 days a week · Hours shown in New York time</span>
          </Reveal>
        </div>

        <div className="clubs-grid">
          {CLUBS.map((club, index) => {
            const status = getClubStatus(club);
            const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(club.address)}`;
            return (
              <Reveal key={club.id} delay={index * 0.1} y={34}>
                <article className="club-card">
                  <div className="club-card__media">
                    <img
                      src={club.image}
                      alt={club.imageAlt}
                      loading="lazy"
                      width="1184"
                      height="880"
                    />
                    <div className="club-card__shade" aria-hidden="true" />
                    <span className={`status ${status.open ? 'status--open' : 'status--closed'}`}>
                      <span className="status__dot" aria-hidden="true" />
                      {status.label} <i>· {status.detail}</i>
                    </span>
                    <span className="club-card__num">
                      {club.index} / 03
                    </span>
                  </div>

                  <div className="club-card__body">
                    <div className="club-card__heading">
                      <div>
                        <span className="club-card__area">{club.area}</span>
                        <h3 className="club-card__name display">{club.name}</h3>
                      </div>
                      <span className="club-card__tag serif">{club.tagline}</span>
                    </div>

                    <p className="club-card__desc">{club.description}</p>

                    <div className="club-card__info">
                      <div className="club-card__row">
                        <MapPin size={16} strokeWidth={1.8} aria-hidden="true" />
                        <span>{club.address}</span>
                      </div>
                      <div className="club-card__row">
                        <Clock size={16} strokeWidth={1.8} aria-hidden="true" />
                        <span>{club.hoursLabel}</span>
                      </div>
                    </div>

                    <ul className="club-card__tags" aria-label={`${club.name} facilities`}>
                      {club.amenities.map((amenity) => (
                        <li key={amenity}>{amenity}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="club-card__foot">
                    <button
                      type="button"
                      className="btn btn--primary btn--sm"
                      onClick={() =>
                        onBook({
                          club: club.id,
                          session: 'Free intro & gym tour',
                          interest: 'Free intro & gym tour',
                        })
                      }
                    >
                      <span className="btn__label">Book at {club.name}</span>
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
                    <a
                      className="club-card__dir"
                      href={mapUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Get directions to Kinetic ${club.name}`}
                    >
                      Directions
                      <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
