import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useAnimationControls } from 'framer-motion';
import { Check, ChevronDown, Mail, ShieldCheck } from 'lucide-react';
import {
  CLUBS,
  EXPERIENCE_OPTIONS,
  INTEREST_OPTIONS,
  SESSION_OPTIONS,
  TIME_SLOTS,
} from '../data/content';
import { Eyebrow, LinesHeading, Reveal } from './UI';

const STORAGE_KEY = 'kinetic-bookings';

function toInputDate(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(
    date.getDate(),
  ).padStart(2, '0')}`;
}

function getDateInputValue(offsetDays = 0) {
  const date = new Date();
  date.setDate(date.getDate() + offsetDays);
  return toInputDate(date);
}

function makeInitialForm() {
  return {
    name: '',
    email: '',
    phone: '',
    club: CLUBS[0].id,
    session: SESSION_OPTIONS[0],
    date: getDateInputValue(1),
    time: '17:30',
    interest: INTEREST_OPTIONS[0],
    experience: EXPERIENCE_OPTIONS[0],
  };
}

function formatDateLong(value) {
  if (!value) return '';
  const date = new Date(`${value}T12:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

function timeLabel(value) {
  return TIME_SLOTS.find((slot) => slot.value === value)?.label ?? value;
}

function validate(form) {
  const errors = {};
  if (form.name.trim().length < 2) errors.name = 'Please enter your full name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = 'Enter a valid email address.';
  }
  if (!form.club) errors.club = 'Choose a club.';
  if (!form.session) errors.session = 'Choose a session.';
  if (!form.date) {
    errors.date = 'Pick a date.';
  } else if (form.date < getDateInputValue(0)) {
    errors.date = 'Pick today or a later date.';
  }
  if (!form.time) errors.time = 'Pick a time.';
  return errors;
}

function buildMailto(booking, clubName) {
  const body = [
    'Hi Kinetic,',
    '',
    "I'd like to book the session below.",
    '',
    `Reference: ${booking.id}`,
    `Name: ${booking.name}`,
    `Email: ${booking.email}`,
    `Phone: ${booking.phone || '—'}`,
    `Club: ${clubName}`,
    `Session: ${booking.session}`,
    `Date: ${formatDateLong(booking.date)}`,
    `Time: ${timeLabel(booking.time)}`,
    `Interested in: ${booking.interest}`,
    `Experience: ${booking.experience}`,
    '',
    'Thank you!',
  ].join('\n');
  return `mailto:hello@kinetic.club?subject=${encodeURIComponent(
    `Session request ${booking.id} — ${booking.name}`,
  )}&body=${encodeURIComponent(body)}`;
}

function SelectField({ id, name, label, value, onChange, error, children }) {
  const errorId = `${id}-error`;
  return (
    <div className="field">
      <label htmlFor={id}>
        {label} <span className="req" aria-hidden="true">*</span>
      </label>
      <div className="select-wrap">
        <select
          id={id}
          name={name}
          value={value}
          onChange={onChange}
          required
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? errorId : undefined}
        >
          {children}
        </select>
        <ChevronDown size={16} strokeWidth={1.8} aria-hidden="true" />
      </div>
      {error && (
        <span className="field__error" id={errorId} role="alert">
          {error}
        </span>
      )}
    </div>
  );
}

export default function Booking({ preset }) {
  const [form, setForm] = useState(makeInitialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(null);
  const formRef = useRef(null);
  const confirmRef = useRef(null);
  const shakeControls = useAnimationControls();
  const todayValue = getDateInputValue(0);

  useEffect(() => {
    if (!preset) return;
    setSubmitted(null);
    setErrors({});
    setForm((previous) => ({
      ...previous,
      ...(preset.club ? { club: preset.club } : {}),
      ...(preset.session ? { session: preset.session } : {}),
      ...(preset.interest ? { interest: preset.interest } : {}),
    }));
  }, [preset]);

  useEffect(() => {
    if (submitted) confirmRef.current?.focus({ preventScroll: true });
  }, [submitted]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
    if (errors[name]) {
      setErrors((previous) => {
        const next = { ...previous };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    const keys = Object.keys(nextErrors);

    if (keys.length > 0) {
      shakeControls.start({
        x: [0, -9, 9, -6, 6, -3, 0],
        transition: { duration: 0.42, ease: 'easeInOut' },
      });
      const firstField = formRef.current?.querySelector(`[name="${keys[0]}"]`);
      if (firstField instanceof HTMLElement) firstField.focus();
      return;
    }

    const booking = {
      id: `KNT-${Math.random().toString(36).slice(2, 6).toUpperCase()}`,
      ...form,
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      createdAt: new Date().toISOString(),
    };

    try {
      const stored = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '[]');
      const list = Array.isArray(stored) ? stored : [];
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...list, booking].slice(-20)));
    } catch {
      // Storage can be blocked in private mode. The confirmation still works.
    }

    setErrors({});
    setSubmitted(booking);
  };

  const handleReset = () => {
    setSubmitted(null);
    setErrors({});
    setForm((previous) => ({
      ...makeInitialForm(),
      name: previous.name,
      email: previous.email,
      phone: previous.phone,
      experience: previous.experience,
    }));
  };

  const submittedClub = submitted
    ? CLUBS.find((club) => club.id === submitted.club)?.name ?? submitted.club
    : '';

  return (
    <section className="section dark booking" id="book">
      <div className="booking__glow" aria-hidden="true" />
      <div className="wrap">
        <div className="booking__head">
          <div>
            <Eyebrow index="06" light>
              Book a session
            </Eyebrow>
            <LinesHeading
              className="display display--xl display--light"
              lines={[
                'Your first move',
                <span className="serif" key="starts">
                  starts here.
                </span>,
              ]}
            />
          </div>
          <Reveal className="booking__head-aside" delay={0.1}>
            <p>
              Book a free intro and gym tour, or jump straight into a session. We&apos;ll reply
              within two hours during opening hours.
            </p>
          </Reveal>
        </div>

        <div className="booking__grid">
          <Reveal className="booking__form-col" y={30}>
            <motion.div className="booking-card" animate={shakeControls}>
              <AnimatePresence mode="wait" initial={false}>
                {!submitted ? (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                  >
                    <div className="booking-card__head">
                      <div>
                        <h3 className="booking-card__title display">Book your first session</h3>
                        <p className="booking-card__sub">
                          Takes less than 60 seconds. No payment needed.
                        </p>
                      </div>
                      <span className="booking-card__badge">Free</span>
                    </div>

                    <form
                      ref={formRef}
                      className="booking-form"
                      onSubmit={handleSubmit}
                      noValidate
                    >
                      <div className="field field--full">
                        <label htmlFor="bf-name">
                          Full name <span className="req" aria-hidden="true">*</span>
                        </label>
                        <input
                          id="bf-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          placeholder="Alex Morgan"
                          value={form.name}
                          onChange={handleChange}
                          required
                          aria-invalid={errors.name ? 'true' : undefined}
                          aria-describedby={errors.name ? 'bf-name-error' : undefined}
                        />
                        {errors.name && (
                          <span className="field__error" id="bf-name-error" role="alert">
                            {errors.name}
                          </span>
                        )}
                      </div>

                      <div className="field">
                        <label htmlFor="bf-email">
                          Email <span className="req" aria-hidden="true">*</span>
                        </label>
                        <input
                          id="bf-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          placeholder="alex@email.com"
                          value={form.email}
                          onChange={handleChange}
                          required
                          aria-invalid={errors.email ? 'true' : undefined}
                          aria-describedby={errors.email ? 'bf-email-error' : undefined}
                        />
                        {errors.email && (
                          <span className="field__error" id="bf-email-error" role="alert">
                            {errors.email}
                          </span>
                        )}
                      </div>

                      <div className="field">
                        <label htmlFor="bf-phone">
                          Phone <em>optional</em>
                        </label>
                        <input
                          id="bf-phone"
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          placeholder="(212) 555-0123"
                          value={form.phone}
                          onChange={handleChange}
                        />
                      </div>

                      <SelectField
                        id="bf-club"
                        name="club"
                        label="Club"
                        value={form.club}
                        onChange={handleChange}
                        error={errors.club}
                      >
                        {CLUBS.map((club) => (
                          <option key={club.id} value={club.id}>
                            {club.name} — {club.area}
                          </option>
                        ))}
                      </SelectField>

                      <SelectField
                        id="bf-session"
                        name="session"
                        label="Session"
                        value={form.session}
                        onChange={handleChange}
                        error={errors.session}
                      >
                        {SESSION_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </SelectField>

                      <div className="field">
                        <label htmlFor="bf-date">
                          Preferred date <span className="req" aria-hidden="true">*</span>
                        </label>
                        <input
                          id="bf-date"
                          name="date"
                          type="date"
                          min={todayValue}
                          value={form.date}
                          onChange={handleChange}
                          required
                          aria-invalid={errors.date ? 'true' : undefined}
                          aria-describedby={errors.date ? 'bf-date-error' : undefined}
                        />
                        {errors.date && (
                          <span className="field__error" id="bf-date-error" role="alert">
                            {errors.date}
                          </span>
                        )}
                      </div>

                      <SelectField
                        id="bf-time"
                        name="time"
                        label="Preferred time"
                        value={form.time}
                        onChange={handleChange}
                        error={errors.time}
                      >
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot.value} value={slot.value}>
                            {slot.label}
                          </option>
                        ))}
                      </SelectField>

                      <SelectField
                        id="bf-interest"
                        name="interest"
                        label="I'm interested in"
                        value={form.interest}
                        onChange={handleChange}
                        error={errors.interest}
                      >
                        {INTEREST_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </SelectField>

                      <SelectField
                        id="bf-experience"
                        name="experience"
                        label="Experience level"
                        value={form.experience}
                        onChange={handleChange}
                        error={errors.experience}
                      >
                        {EXPERIENCE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </SelectField>

                      <div className="field--full booking-form__submit">
                        <button type="submit" className="btn btn--primary btn--lg btn--wide">
                          <span className="btn__label">Lock in my session</span>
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
                    </form>

                    <p className="booking-card__fine">
                      <ShieldCheck size={15} strokeWidth={1.8} aria-hidden="true" />
                      <span>
                        No payment needed. Preview mode saves this request on your device only. To
                        confirm now, <a href="mailto:hello@kinetic.club">email hello@kinetic.club</a>.
                      </span>
                    </p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="success"
                    id="booking-confirmation"
                    ref={confirmRef}
                    tabIndex={-1}
                    className="booking-success"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    onAnimationComplete={() => confirmRef.current?.focus({ preventScroll: true })}
                  >
                    <motion.span
                      className="booking-success__icon"
                      initial={{ scale: 0, rotate: -30 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.1 }}
                      aria-hidden="true"
                    >
                      <Check size={30} strokeWidth={2.4} />
                    </motion.span>
                    <span className="booking-success__eyebrow">
                      Request saved · {submitted.id}
                    </span>
                    <h3 className="booking-success__title display">
                      You&apos;re in,{' '}
                      <span className="serif">{submitted.name.trim().split(/\s+/)[0]}.</span>
                    </h3>
                    <p className="booking-success__text">
                      Your session request is saved on this device. Here is what you picked:
                    </p>

                    <dl className="booking-success__summary">
                      <div>
                        <dt>Session</dt>
                        <dd>{submitted.session}</dd>
                      </div>
                      <div>
                        <dt>Club</dt>
                        <dd>{submittedClub}</dd>
                      </div>
                      <div>
                        <dt>Date</dt>
                        <dd>{formatDateLong(submitted.date)}</dd>
                      </div>
                      <div>
                        <dt>Time</dt>
                        <dd>{timeLabel(submitted.time)}</dd>
                      </div>
                      <div>
                        <dt>Interest</dt>
                        <dd>{submitted.interest}</dd>
                      </div>
                      <div>
                        <dt>Experience</dt>
                        <dd>{submitted.experience}</dd>
                      </div>
                    </dl>

                    <div className="booking-success__actions">
                      <a
                        className="btn btn--primary"
                        href={buildMailto(submitted, submittedClub)}
                      >
                        <span className="btn__label">Send request by email</span>
                        <span className="btn__icon" aria-hidden="true">
                          <Mail size={16} strokeWidth={1.8} />
                        </span>
                      </a>
                      <button type="button" className="btn btn--ghost-dark" onClick={handleReset}>
                        <span className="btn__label">Book another</span>
                      </button>
                    </div>

                    <p className="booking-success__note">
                      Preview mode does not send email. Tap above to send it from your mail app, or
                      call <a href="tel:+12125550148">(212) 555-0148</a>.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </Reveal>

          <Reveal className="booking__visual-col" y={30} delay={0.12}>
            <div className="booking-visual">
              <div className="img-kb img-kb--booking">
                <img
                  src="/images/coaching.webp"
                  alt="A Kinetic coach guiding a member through a lift in a sunlit studio"
                  loading="lazy"
                  width="880"
                  height="1184"
                />
              </div>
              <div className="booking-visual__shade" aria-hidden="true" />
              <span className="booking-visual__pill">
                <span className="live-dot live-dot--dark" aria-hidden="true" />
                First session free
              </span>
              <div className="booking-visual__bottom">
                <span className="booking-visual__kicker">Your first visit</span>
                <p className="booking-visual__quote serif">
                  We&apos;ll meet you
                  <br />
                  at your level.
                </p>
              </div>
            </div>

            <div className="booking-steps">
              <div>
                <span>01</span>
                <p>Tell us where and when.</p>
              </div>
              <div>
                <span>02</span>
                <p>We match you with the right coach.</p>
              </div>
              <div>
                <span>03</span>
                <p>Show up. We bring the plan, the towel and the playlist.</p>
              </div>
            </div>

            <div className="booking-contact">
              <a href="mailto:hello@kinetic.club">
                <Mail size={15} strokeWidth={1.8} aria-hidden="true" />
                hello@kinetic.club
              </a>
              <a href="tel:+12125550148">(212) 555-0148</a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
