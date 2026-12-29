import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Sparkles,
  Trash2,
} from 'lucide-react';

const EASE_OUT = [0.22, 1, 0.36, 1] as const;
const BOOKINGS_KEY = 'money_matters_appointments_v1';

interface AppointmentRecord {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  experience: string;
  goal: string;
  preferredDate: string;
  timeSlot: string;
  notes: string;
  createdAt: string;
}

const EXPERIENCE_LEVELS = [
  'Complete beginner',
  'Savings / FDs only',
  'Doing SIPs / Mutual Funds',
  'Buying direct stocks',
];

const FOCUS_GOALS = [
  'Getting started from zero (Module 1)',
  'Mutual Funds, SIPs & Gold mix (Module 2)',
  'Understanding fundamentals (P/E, P/B, YoY)',
  'Planning my first calm portfolio',
  'General 1-on-1 Q&A',
];

const TIME_SLOTS = [
  '10:00 AM IST',
  '12:30 PM IST',
  '04:00 PM IST',
  '06:30 PM IST',
  '08:00 PM IST',
];

function getTomorrowIso(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
}

function readStoredBookings(): AppointmentRecord[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(BOOKINGS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as AppointmentRecord[]) : [];
  } catch {
    return [];
  }
}

export const BookAppointmentPage: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [experience, setExperience] = useState(EXPERIENCE_LEVELS[0]);
  const [goal, setGoal] = useState(FOCUS_GOALS[0]);
  const [preferredDate, setPreferredDate] = useState(getTomorrowIso);
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[2]);
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const [bookings, setBookings] = useState<AppointmentRecord[]>(() =>
    readStoredBookings()
  );
  const [submittedRecord, setSubmittedRecord] =
    useState<AppointmentRecord | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const persistBookings = (next: AppointmentRecord[]) => {
    setBookings(next);
    try {
      window.localStorage.setItem(BOOKINGS_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanName = fullName.trim();
    const cleanEmail = email.trim();
    const cleanPhone = phone.replace(/\s+/g, '');

    if (cleanName.length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (!/^\+?[\d-]{10,14}$/.test(cleanPhone)) {
      setErrorMsg('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!preferredDate) {
      setErrorMsg('Please choose a preferred date.');
      return;
    }

    const record: AppointmentRecord = {
      id: `MM-${Math.floor(100000 + Math.random() * 900000)}`,
      fullName: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      experience,
      goal,
      preferredDate,
      timeSlot,
      notes: notes.trim(),
      createdAt: new Date().toISOString(),
    };

    const next = [record, ...bookings];
    persistBookings(next);
    setSubmittedRecord(record);
    setNotes('');
  };

  const handleCancelBooking = (id: string) => {
    const next = bookings.filter((b) => b.id !== id);
    persistBookings(next);
    if (submittedRecord?.id === id) {
      setSubmittedRecord(null);
    }
  };

  return (
    <div className="appt-page">
      <div className="hero-grid-bg hero-grid-soft" aria-hidden="true" />
      <div className="container appt-inner">
        <div className="appt-grid">
          {/* Left Info Column */}
          <motion.div
            className="appt-info"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
          >
            <p className="mono-label section-kicker">
              PERSONALIZED 1-ON-1 GUIDANCE
            </p>
            <h1 className="appt-title">
              Book a free session tailored to your{' '}
              <span className="accent-line">investing journey</span>
            </h1>
            <p className="appt-lead">
              Every beginner starts from a different place. Tell us a little
              about your goals and comfort level, and we will walk through a
              calm 20-minute 1-on-1 call to help you learn and invest with
              clarity.
            </p>

            <ul className="appt-highlights">
              <li>
                <span className="appt-check" aria-hidden="true">
                  <Check size={15} strokeWidth={3} />
                </span>
                <div>
                  <strong>Understand your exact needs</strong>
                  <p>
                    Map out your timeline, emergency fund comfort, and which
                    modules fit best right now.
                  </p>
                </div>
              </li>
              <li>
                <span className="appt-check" aria-hidden="true">
                  <Check size={15} strokeWidth={3} />
                </span>
                <div>
                  <strong>Plain-English rupee walkthroughs</strong>
                  <p>
                    Ask anything about SIPs, P/E &amp; P/B basics, Gold vs
                    Mutual Funds, or Demat accounts without jargon.
                  </p>
                </div>
              </li>
              <li>
                <span className="appt-check" aria-hidden="true">
                  <ShieldCheck size={15} strokeWidth={2.5} />
                </span>
                <div>
                  <strong>Zero pressure, educational only</strong>
                  <p>
                    Calm guidance to help you build confidence — no hot stock
                    tips or pushy sales pitches.
                  </p>
                </div>
              </li>
            </ul>

            {bookings.length > 0 && (
              <div className="appt-saved-box">
                <p className="mono-micro appt-saved-heading">
                  YOUR SCHEDULED REQUESTS ({bookings.length})
                </p>
                <div className="appt-saved-list">
                  {bookings.map((item) => (
                    <div key={item.id} className="appt-saved-item">
                      <div>
                        <strong>
                          {item.preferredDate} · {item.timeSlot}
                        </strong>
                        <span className="mono-micro">
                          {item.id} · {item.goal}
                        </span>
                      </div>
                      <button
                        type="button"
                        className="appt-remove-btn"
                        onClick={() => handleCancelBooking(item.id)}
                        aria-label={`Remove booking ${item.id}`}
                        title="Cancel request"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>

          {/* Right Form / Confirmation Card */}
          <motion.div
            className="appt-card"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: EASE_OUT }}
          >
            {submittedRecord ? (
              <div className="appt-confirmed">
                <div className="appt-confirm-icon" aria-hidden="true">
                  <CheckCircle2 size={30} />
                </div>
                <span className="mono-label">APPOINTMENT REQUEST SAVED</span>
                <h2>You’re all set, {submittedRecord.fullName}!</h2>
                <p>
                  We’ve saved your personalized session request. Keep your
                  booking reference handy below.
                </p>

                <div className="appt-summary-grid">
                  <div>
                    <span className="mono-micro">REFERENCE</span>
                    <strong>{submittedRecord.id}</strong>
                  </div>
                  <div>
                    <span className="mono-micro">DATE &amp; TIME</span>
                    <strong>
                      {submittedRecord.preferredDate} · {submittedRecord.timeSlot}
                    </strong>
                  </div>
                  <div>
                    <span className="mono-micro">EXPERIENCE</span>
                    <strong>{submittedRecord.experience}</strong>
                  </div>
                  <div>
                    <span className="mono-micro">FOCUS AREA</span>
                    <strong>{submittedRecord.goal}</strong>
                  </div>
                </div>

                <div className="appt-confirm-actions">
                  <Link to="/module-1" className="btn-primary-modern">
                    Explore Module 1
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                  <button
                    type="button"
                    className="btn-outline"
                    onClick={() => setSubmittedRecord(null)}
                  >
                    Book another slot
                  </button>
                </div>
              </div>
            ) : (
              <form className="appt-form" onSubmit={handleSubmit} noValidate>
                <div className="appt-form-head">
                  <Sparkles size={17} className="appt-head-icon" aria-hidden="true" />
                  <h2>Enter your details</h2>
                </div>

                {errorMsg && (
                  <div className="appt-error-banner" role="alert">
                    {errorMsg}
                  </div>
                )}

                <div className="appt-field-row">
                  <div className="appt-field">
                    <label htmlFor="appt-name">Full name *</label>
                    <input
                      id="appt-name"
                      type="text"
                      required
                      placeholder="e.g. Aarav Sharma"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                    />
                  </div>

                  <div className="appt-field">
                    <label htmlFor="appt-phone">Mobile / WhatsApp *</label>
                    <input
                      id="appt-phone"
                      type="tel"
                      required
                      placeholder="e.g. 9876543210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                </div>

                <div className="appt-field">
                  <label htmlFor="appt-email">Email address *</label>
                  <input
                    id="appt-email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div className="appt-field">
                  <span className="appt-label">Your current experience</span>
                  <div className="appt-chip-group" role="radiogroup" aria-label="Current experience">
                    {EXPERIENCE_LEVELS.map((lvl) => (
                      <button
                        key={lvl}
                        type="button"
                        role="radio"
                        aria-checked={experience === lvl}
                        className={`appt-chip ${experience === lvl ? 'is-selected' : ''}`}
                        onClick={() => setExperience(lvl)}
                      >
                        {lvl}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="appt-field">
                  <label htmlFor="appt-goal">What would you like help with?</label>
                  <select
                    id="appt-goal"
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                  >
                    {FOCUS_GOALS.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="appt-field-row">
                  <div className="appt-field">
                    <label htmlFor="appt-date">
                      <Calendar size={14} aria-hidden="true" /> Preferred date *
                    </label>
                    <input
                      id="appt-date"
                      type="date"
                      min={getTomorrowIso()}
                      required
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                    />
                  </div>

                  <div className="appt-field">
                    <label htmlFor="appt-time">
                      <Clock size={14} aria-hidden="true" /> Preferred slot (IST)
                    </label>
                    <select
                      id="appt-time"
                      value={timeSlot}
                      onChange={(e) => setTimeSlot(e.target.value)}
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="appt-field">
                  <label htmlFor="appt-notes">
                    Anything specific on your mind? (optional)
                  </label>
                  <textarea
                    id="appt-notes"
                    rows={3}
                    placeholder="e.g. I earn Rs. 60,000/month and want to understand how much to keep in an emergency fund vs SIPs."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </div>

                <button type="submit" className="btn-primary-modern btn-full">
                  Confirm Appointment
                  <ArrowRight size={17} aria-hidden="true" />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};
