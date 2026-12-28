import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Cpu,
  ExternalLink,
  GraduationCap,
  Handshake,
  Loader2,
  Send,
  Users,
} from 'lucide-react';
import SEOHead from '../components/SEOHead';
import PageHero from '../components/PageHero';
import MetricStrip from '../components/MetricStrip';
import Reveal from '../components/Reveal';
import { HERO_ASSETS } from '../data/assets';
import { JOIN_TRACKS, SITE_INFO } from '../data/siteData';
import { FIELD_LIMITS, isValidEmail } from '../utils/validation';
import { sendHubEmail } from '../utils/sendEmail';

const TRACK_META = {
  makers: {
    icon: Cpu,
    timeline: 'INSTANT ACCESS',
    badgeClass: 'border-emerald-200 bg-emerald-50 text-[#059669]',
    nextStepNote: 'Join Telegram immediately and RSVP for the next monthly Accra or campus meetup.',
  },
  educators: {
    icon: GraduationCap,
    timeline: '2–3 BUSINESS DAYS',
    badgeClass: 'border-sky-200 bg-sky-50 text-[#0369A1]',
    nextStepNote: 'Our STEMAIDE team schedules a curriculum and hardware-kit readiness call with your school.',
  },
  partners: {
    icon: Handshake,
    timeline: '1–2 BUSINESS DAYS',
    badgeClass: 'border-amber-200 bg-amber-50 text-[#D97706]',
    nextStepNote: 'Receive a tailored sponsorship deck, lab-adoption budget, or volunteer mentorship schedule.',
  },
};

const VOLUNTEER_ROLES = [
  'Embedded Systems & IoT Mentor',
  'AI / TinyML Workshop Facilitator',
  'Robotics & 3D Printing Instructor',
  'IoT 4 Her Mentor',
  'Event Operations & Community Lead',
];

const VOLUNTEER_AVAILABILITY = [
  'Virtual Masterclass (1–2 hrs/month)',
  'Accra In-Person Meetup & Lab Clinic',
  'Hackathon Judge or Technical Mentor',
  'School Workshop & STEMAIDE Support',
];

function generateVolunteerRef() {
  const randomCode = Math.floor(1000 + Math.random() * 9000);
  return `VOL-2026-${randomCode}`;
}

export default function JoinPage() {
  const [activeTrackId, setActiveTrackId] = useState(JOIN_TRACKS[0].id);

  // Inline Quick Volunteer / Mentor Interest mini-form state
  const [volForm, setVolForm] = useState({
    name: '',
    email: '',
    specialty: VOLUNTEER_ROLES[0],
    availability: VOLUNTEER_AVAILABILITY[0],
    note: '',
    website: '',
  });
  const [volErrors, setVolErrors] = useState({});
  const [volSubmitError, setVolSubmitError] = useState('');
  const [volSubmitting, setVolSubmitting] = useState(false);
  const [volSubmitted, setVolSubmitted] = useState(null);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const activeTrack =
    JOIN_TRACKS.find((track) => track.id === activeTrackId) || JOIN_TRACKS[0];
  const activeMeta = TRACK_META[activeTrack.id] || TRACK_META.makers;
  const ActiveIcon = activeMeta.icon;

  const handleVolChange = (e) => {
    const { name, value } = e.target;
    setVolForm((prev) => ({ ...prev, [name]: value }));
    if (volErrors[name]) {
      setVolErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleVolSubmit = async (e) => {
    e.preventDefault();
    const errors = {};
    const name = volForm.name.trim();
    const email = volForm.email.trim();
    const note = volForm.note.trim();

    if (!name) {
      errors.name = 'Please enter your full name.';
    } else if (name.length > FIELD_LIMITS.name) {
      errors.name = `Full name must be ${FIELD_LIMITS.name} characters or fewer.`;
    }
    if (!email) {
      errors.email = 'Please enter your email address.';
    } else if (!isValidEmail(email)) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!VOLUNTEER_ROLES.includes(volForm.specialty)) {
      errors.specialty = 'Select a valid technical focus.';
    }
    if (!VOLUNTEER_AVAILABILITY.includes(volForm.availability)) {
      errors.availability = 'Select a valid availability format.';
    }
    if (note.length > FIELD_LIMITS.messageMax) {
      errors.note = `Background note must be ${FIELD_LIMITS.messageMax} characters or fewer.`;
    }

    if (Object.keys(errors).length > 0) {
      setVolErrors(errors);
      setVolSubmitError('');
      return;
    }

    setVolErrors({});
    setVolSubmitError('');
    setVolSubmitting(true);

    try {
      const result = await sendHubEmail({
        type: 'volunteer',
        name,
        email,
        message: note,
        website: volForm.website,
        meta: {
          specialty: volForm.specialty,
          availability: volForm.availability,
        },
      });
      setVolSubmitted({
        referenceId: result.referenceId || generateVolunteerRef(),
        ...volForm,
      });
    } catch (err) {
      setVolSubmitError(err.message);
    } finally {
      setVolSubmitting(false);
    }
  };

  const resetVolForm = () => {
    setVolForm({
      name: '',
      email: '',
      specialty: VOLUNTEER_ROLES[0],
      availability: VOLUNTEER_AVAILABILITY[0],
      note: '',
      website: '',
    });
    setVolErrors({});
    setVolSubmitError('');
    setVolSubmitted(null);
  };

  return (
    <div className="bg-canvas">
      <SEOHead
        title="Join the Hub"
        description="Choose your pathway into IoT Network Hub Africa—whether you are a student, maker, or developer joining Telegram, an educator onboarding STEMAIDE, or a partner, sponsor, or technical volunteer."
        path="/join"
        ogImage="/assets/hero/hero-about.webp"
      />

      <PageHero
        eyebrow="SEGMENTED ONBOARDING HUB"
        title="Choose Your Pathway Into IoT Network Hub Africa"
        description="Every builder, school, and partner arrives with a different mission. Select your dedicated track—Students & Makers for instant Telegram and meetup access, Educators & Schools for STEMAIDE labs, or Partners, Sponsors & Volunteers for structured ecosystem impact."
        image={HERO_ASSETS.about}
      >
        <a
          href={SITE_INFO.socials.telegram}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary"
        >
          Join Telegram Community
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </a>
        <a href="#volunteer-interest" className="btn-secondary">
          Volunteer / Mentor Intake
        </a>
      </PageHero>

      <MetricStrip />

      {/* Interactive Track Selector */}
      <section
        aria-labelledby="track-selector-heading"
        className="py-14 lg:py-20"
      >
        <div className="container-shell">
          <div className="max-w-2xl">
            <p className="mono-eyebrow">INTERACTIVE PATHWAY SELECTOR</p>
            <h2
              id="track-selector-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl"
            >
              Three Purpose-Built Onboarding Tracks
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#475569]">
              Switch between tracks to inspect onboarding benefits, response timelines, and direct next steps—or compare all three pathways side-by-side below.
            </p>
          </div>

          {/* Tabs */}
          <div
            role="tablist"
            aria-label="Onboarding pathways"
            className="mt-8 grid gap-3 sm:grid-cols-3"
          >
            {JOIN_TRACKS.map((track) => {
              const meta = TRACK_META[track.id] || TRACK_META.makers;
              const Icon = meta.icon;
              const isSelected = track.id === activeTrack.id;

              return (
                <button
                  key={track.id}
                  id={`tab-${track.id}`}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  aria-controls={`panel-${track.id}`}
                  onClick={() => setActiveTrackId(track.id)}
                  className={`group flex cursor-pointer items-start gap-3.5 rounded-xl border p-4 text-left transition-all duration-200 ease-out active:scale-[0.99] ${
                    isSelected
                      ? '-translate-y-0.5 border-[#0284C7] bg-white shadow-md shadow-sky-900/[0.04] ring-1 ring-[#0284C7]/25'
                      : 'border-slate-200 bg-white/80 hover:-translate-y-0.5 hover:border-sky-300/80 hover:bg-white hover:shadow-sm'
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors duration-200 ${
                      isSelected
                        ? 'border-sky-200 bg-sky-50 text-[#0284C7]'
                        : 'border-slate-200 bg-[#F8FAFC] text-[#475569] group-hover:border-sky-200 group-hover:bg-sky-50/70 group-hover:text-[#0284C7]'
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <span
                      className={`block font-mono text-[11px] font-semibold uppercase tracking-wider transition-colors duration-200 ${
                        isSelected ? 'text-[#0369A1]' : 'text-slate-500'
                      }`}
                    >
                      {track.code}
                    </span>
                    <span className="mt-0.5 block text-sm font-bold text-[#0F172A] sm:text-base">
                      {track.title}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Track Detail Panel */}
          <div
            key={activeTrack.id}
            id={`panel-${activeTrack.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${activeTrack.id}`}
            className="editorial-card animate-page-enter mt-6 p-6 sm:p-8 lg:p-10"
          >
            <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-xs font-semibold uppercase tracking-wider ${activeMeta.badgeClass}`}
                  >
                    <ActiveIcon className="h-3.5 w-3.5" aria-hidden="true" />
                    {activeTrack.code}
                  </span>
                  <span className="rounded-md border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 font-mono text-xs font-medium text-[#475569]">
                    ONBOARDING: {activeMeta.timeline}
                  </span>
                </div>

                <h3 className="mt-4 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
                  {activeTrack.title}
                </h3>
                <p className="mt-1 font-mono text-xs uppercase tracking-wider text-slate-500">
                  Ideal for: {activeTrack.audience}
                </p>
                <p className="mt-4 text-base leading-relaxed text-[#475569]">
                  {activeTrack.summary}
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  {activeTrack.primaryAction.external ? (
                    <a
                      href={activeTrack.primaryAction.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary"
                    >
                      {activeTrack.primaryAction.label}
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      to={activeTrack.primaryAction.href}
                      className="btn-primary group"
                    >
                      {activeTrack.primaryAction.label}
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  )}

                  {activeTrack.secondaryAction.external ? (
                    <a
                      href={activeTrack.secondaryAction.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary"
                    >
                      {activeTrack.secondaryAction.label}
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      to={activeTrack.secondaryAction.href}
                      className="btn-secondary group"
                    >
                      {activeTrack.secondaryAction.label}
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  )}
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 lg:col-span-5">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Included In This Track
                </p>
                <ul className="mt-4 space-y-3">
                  {activeTrack.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]"
                        aria-hidden="true"
                      />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 border-t border-slate-200 pt-4">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    What Happens Next
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[#475569]">
                    {activeMeta.nextStepNote}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick-Compare Segmented Cards */}
          <div className="mt-12">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-lg font-bold tracking-tight text-[#0F172A] sm:text-xl">
                Quick-Compare All Pathways
              </h3>
              <span className="font-mono text-xs text-slate-500">
                03 ACTIVE TRACKS
              </span>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              {JOIN_TRACKS.map((track, idx) => {
                const meta = TRACK_META[track.id] || TRACK_META.makers;
                const Icon = meta.icon;
                return (
                  <Reveal
                    key={track.id}
                    delay={idx * 90}
                    direction="up"
                    className="h-full"
                  >
                    <article className="editorial-card-lift flex h-full flex-col justify-between p-6">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider ${meta.badgeClass}`}
                          >
                            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                            {track.code}
                          </span>
                          <span className="font-mono text-[11px] text-slate-500">
                            {meta.timeline}
                          </span>
                        </div>

                        <h4 className="mt-4 text-lg font-bold tracking-tight text-[#0F172A]">
                          {track.title}
                        </h4>
                        <p className="mt-1 text-xs font-medium text-slate-500">
                          {track.audience}
                        </p>
                        <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                          {track.summary}
                        </p>

                        <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                          {track.benefits.map((benefit) => (
                            <li
                              key={benefit}
                              className="flex items-start gap-2 text-xs leading-relaxed text-slate-700"
                            >
                              <CheckCircle2
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#059669]"
                                aria-hidden="true"
                              />
                              <span>{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-6 flex flex-col gap-2.5 pt-2">
                        {track.primaryAction.external ? (
                          <a
                            href={track.primaryAction.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-primary w-full"
                          >
                            {track.primaryAction.label}
                            <ExternalLink className="h-4 w-4" aria-hidden="true" />
                          </a>
                        ) : (
                          <Link
                            to={track.primaryAction.href}
                            className="btn-primary group w-full"
                          >
                            {track.primaryAction.label}
                            <ArrowRight
                              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                              aria-hidden="true"
                            />
                          </Link>
                        )}

                        {track.secondaryAction.external ? (
                          <a
                            href={track.secondaryAction.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-secondary w-full"
                          >
                            {track.secondaryAction.label}
                            <ExternalLink className="h-4 w-4" aria-hidden="true" />
                          </a>
                        ) : (
                          <Link
                            to={track.secondaryAction.href}
                            className="btn-secondary group w-full"
                          >
                            {track.secondaryAction.label}
                            <ArrowRight
                              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                              aria-hidden="true"
                            />
                          </Link>
                        )}
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Segmented Next-Steps & Quick Volunteer / Mentor Interest Form */}
      <section
        id="volunteer-interest"
        aria-labelledby="volunteer-heading"
        className="border-t border-slate-200 bg-white py-14 lg:py-20"
      >
        <div className="container-shell">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Column: Segmented Next-Step Cards */}
            <div className="space-y-6 lg:col-span-5">
              <div>
                <p className="mono-eyebrow">ZERO-FRICTION DISPATCH</p>
                <h2
                  id="volunteer-heading"
                  className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl"
                >
                  Community vs. Institutional Next Steps
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
                  We separate open maker onboarding from institutional and volunteer coordination so students get immediate access while schools and partners receive dedicated support.
                </p>
              </div>

              <article className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-5 transition-all duration-300 hover:border-emerald-300 hover:shadow-sm">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#059669]">
                  <Users className="h-4 w-4" aria-hidden="true" />
                  FOR MAKERS & STUDENTS
                </div>
                <h3 className="mt-2 text-base font-bold text-[#0F172A]">
                  Instant Telegram & Meetup Access
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                  No application form required. Join our active Telegram community to troubleshoot Arduino/ESP32 circuits, share projects, and receive monthly meetup invites.
                </p>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  <a
                    href={SITE_INFO.socials.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    Open Telegram Group
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <Link to="/events" className="btn-secondary">
                    See Meetups
                  </Link>
                </div>
              </article>

              <article className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 transition-all duration-300 hover:border-sky-300/80 hover:shadow-sm">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#0369A1]">
                  <Handshake className="h-4 w-4" aria-hidden="true" />
                  FOR SCHOOLS & SPONSORS
                </div>
                <h3 className="mt-2 text-base font-bold text-[#0F172A]">
                  Accra Secretariat Formal Intake
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                  Need a formal proposal for STEMAIDE school kits, corporate sponsorship, or multi-school lab deployment? Use our pre-categorized dispatch form.
                </p>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  <Link
                    to="/contact?category=STEMAIDE%20Program"
                    className="btn-secondary"
                  >
                    STEMAIDE School Intake
                  </Link>
                  <Link
                    to="/contact?category=Partnership"
                    className="btn-secondary"
                  >
                    Partnership Proposal
                  </Link>
                </div>
              </article>
            </div>

            {/* Right Column: Quick Volunteer / Mentor Interest Mini-Form */}
            <div className="lg:col-span-7">
              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 shadow-sm sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-5">
                  <div>
                    <p className="mono-eyebrow">TECHNICAL MENTORS & VOLUNTEERS</p>
                    <h3 className="mt-1 text-xl font-bold tracking-tight text-[#0F172A]">
                      Quick Volunteer / Mentor Interest
                    </h3>
                  </div>
                  <span className="rounded-md border border-amber-200 bg-amber-50 px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#D97706]">
                    2-MIN EXPRESS FORM
                  </span>
                </div>

                {volSubmitted ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="animate-modal-pop mt-6 rounded-xl border border-emerald-200 bg-white p-6 shadow-sm"
                  >
                    <div className="flex items-center gap-2.5 text-[#059669]">
                      <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                      <span className="font-mono text-xs font-semibold uppercase tracking-wider">
                        Sent to {SITE_INFO.email}
                      </span>
                    </div>
                    <h4 className="mt-3 text-lg font-bold text-[#0F172A]">
                      Thank you, {volSubmitted.name}!
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                      Your mentor &amp; volunteer interest has been sent to{' '}
                      <a href={`mailto:${SITE_INFO.email}`} className="font-semibold text-[#0284C7] hover:underline">
                        {SITE_INFO.email}
                      </a>
                      . Our team will reach out to{' '}
                      <span className="font-medium text-[#0F172A]">
                        {volSubmitted.email}
                      </span>{' '}
                      with upcoming workshop schedules.
                    </p>

                    <dl className="mt-5 grid gap-3 rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 sm:grid-cols-2">
                      <div>
                        <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                          Reference ID
                        </dt>
                        <dd className="mt-0.5 font-mono text-sm font-bold text-[#059669]">
                          {volSubmitted.referenceId}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                          Specialty Track
                        </dt>
                        <dd className="mt-0.5 text-sm font-semibold text-[#0F172A]">
                          {volSubmitted.specialty}
                        </dd>
                      </div>
                      <div className="sm:col-span-2">
                        <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                          Preferred Format
                        </dt>
                        <dd className="mt-0.5 text-sm text-slate-700">
                          {volSubmitted.availability}
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-5 flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={resetVolForm}
                        className="btn-secondary"
                      >
                        Submit Another Interest
                      </button>
                      <Link
                        to="/contact?category=Volunteer%20/%20Mentor"
                        className="btn-primary group"
                      >
                        Send Detailed Proposal
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={handleVolSubmit}
                    noValidate
                    className="mt-6 space-y-5"
                  >
                    <input
                      type="text"
                      name="website"
                      value={volForm.website}
                      onChange={handleVolChange}
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      className="hidden"
                    />
                    {volSubmitError && (
                      <div role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-900">
                        <span className="font-semibold">{volSubmitError}</span>{' '}
                        <a href={`mailto:${SITE_INFO.email}`} className="font-semibold underline">
                          {SITE_INFO.email}
                        </a>
                      </div>
                    )}
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="vol-name"
                          className="block text-sm font-semibold text-[#1E293B]"
                        >
                          Full Name <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="vol-name"
                          name="name"
                          type="text"
                          required
                          maxLength={FIELD_LIMITS.name}
                          autoComplete="name"
                          value={volForm.name}
                          onChange={handleVolChange}
                          aria-invalid={Boolean(volErrors.name)}
                          aria-describedby={volErrors.name ? 'vol-name-error' : undefined}
                          placeholder="e.g., Akosua Mensah"
                          className={`mt-1.5 w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#1E293B] placeholder:text-slate-400 ${
                            volErrors.name ? 'border-red-500' : 'border-slate-300'
                          }`}
                        />
                        {volErrors.name && (
                          <p
                            id="vol-name-error"
                            className="mt-1 flex items-center gap-1 text-xs text-red-600"
                          >
                            <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                            {volErrors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="vol-email"
                          className="block text-sm font-semibold text-[#1E293B]"
                        >
                          Email Address <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="vol-email"
                          name="email"
                          type="email"
                          required
                          maxLength={FIELD_LIMITS.email}
                          autoComplete="email"
                          value={volForm.email}
                          onChange={handleVolChange}
                          aria-invalid={Boolean(volErrors.email)}
                          aria-describedby={volErrors.email ? 'vol-email-error' : undefined}
                          placeholder="you@organization.org"
                          className={`mt-1.5 w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#1E293B] placeholder:text-slate-400 ${
                            volErrors.email ? 'border-red-500' : 'border-slate-300'
                          }`}
                        />
                        {volErrors.email && (
                          <p
                            id="vol-email-error"
                            className="mt-1 flex items-center gap-1 text-xs text-red-600"
                          >
                            <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                            {volErrors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="vol-specialty"
                          className="block text-sm font-semibold text-[#1E293B]"
                        >
                          Technical Focus
                        </label>
                        <select
                          id="vol-specialty"
                          name="specialty"
                          value={volForm.specialty}
                          onChange={handleVolChange}
                          className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#1E293B]"
                        >
                          {VOLUNTEER_ROLES.map((role) => (
                            <option key={role} value={role}>
                              {role}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="vol-availability"
                          className="block text-sm font-semibold text-[#1E293B]"
                        >
                          Preferred Format
                        </label>
                        <select
                          id="vol-availability"
                          name="availability"
                          value={volForm.availability}
                          onChange={handleVolChange}
                          className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#1E293B]"
                        >
                          {VOLUNTEER_AVAILABILITY.map((slot) => (
                            <option key={slot} value={slot}>
                              {slot}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="vol-note"
                        className="block text-sm font-semibold text-[#1E293B]"
                      >
                        Brief Background or Portfolio Link{' '}
                        <span className="font-normal text-slate-500">(optional)</span>
                      </label>
                      <textarea
                        id="vol-note"
                        name="note"
                        rows={3}
                        maxLength={FIELD_LIMITS.messageMax}
                        value={volForm.note}
                        onChange={handleVolChange}
                        placeholder="Share your hardware/AI experience, GitHub/LinkedIn, or a workshop topic you would like to lead..."
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#1E293B] placeholder:text-slate-400"
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <button
                        type="submit"
                        disabled={volSubmitting}
                        className="btn-primary"
                      >
                        {volSubmitting ? (
                          <>
                            <Loader2
                              className="h-4 w-4 animate-spin"
                              aria-hidden="true"
                            />
                            Registering Interest...
                          </>
                        ) : (
                          <>
                            <Send className="h-4 w-4" aria-hidden="true" />
                            Register Volunteer Interest
                          </>
                        )}
                      </button>
                      <Link
                        to="/contact?category=Volunteer%20/%20Mentor"
                        className="text-xs font-semibold text-[#475569] transition-colors duration-200 hover:text-[#0284C7] hover:underline"
                      >
                        Prefer the full contact form? →
                      </Link>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
