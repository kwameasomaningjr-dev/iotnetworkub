import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Loader2,
  MapPin,
  Sparkles,
  Ticket,
  Users,
  X,
} from 'lucide-react';
import SEOHead from '../components/SEOHead';
import PageHero from '../components/PageHero';
import OptimizedImage from '../components/OptimizedImage';
import Reveal from '../components/Reveal';
import { HERO_ASSETS } from '../data/assets';
import { EVENTS, SITE_INFO } from '../data/siteData';
import { FIELD_LIMITS, isValidEmail } from '../utils/validation';
import { sendHubEmail } from '../utils/sendEmail';

const EVENT_CATEGORIES = [
  'All',
  'Flagship Conferences',
  'Monthly Meetups',
  'Hackathons',
  'Workshops',
];

const RSVP_TRACKS = [
  'Student/Maker',
  'Educator',
  'Professional/Partner',
];

function generateConfirmationCode(eventId) {
  const prefix = eventId
    .replace(/[^a-zA-Z0-9]/g, '')
    .slice(0, 4)
    .toUpperCase();
  const suffix = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `INH-${prefix}-${suffix}`;
}

export default function EventsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [rsvpedEvents, setRsvpedEvents] = useState({});
  const [modalEvent, setModalEvent] = useState(null);

  // RSVP Modal form state
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [track, setTrack] = useState(RSVP_TRACKS[0]);
  const [formErrors, setFormErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeConfirmation, setActiveConfirmation] = useState(null);

  const nameInputRef = useRef(null);
  const closeButtonRef = useRef(null);

  const featuredEvent = EVENTS[0];

  const categoryCounts = useMemo(() => {
    const counts = { All: EVENTS.length };
    EVENT_CATEGORIES.slice(1).forEach((cat) => {
      counts[cat] = EVENTS.filter((ev) => ev.category === cat).length;
    });
    return counts;
  }, []);

  const filteredEvents = useMemo(() => {
    if (selectedCategory === 'All') return EVENTS;
    return EVENTS.filter((ev) => ev.category === selectedCategory);
  }, [selectedCategory]);

  // Lock body scroll & handle Escape key when RSVP modal is open
  useEffect(() => {
    if (!modalEvent) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && !isSubmitting) {
        setModalEvent(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    // Move focus into the dialog
    const focusTimer = window.setTimeout(() => {
      if (activeConfirmation) {
        closeButtonRef.current?.focus();
      } else {
        nameInputRef.current?.focus();
      }
    }, 20);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      window.clearTimeout(focusTimer);
    };
  }, [modalEvent, isSubmitting, activeConfirmation]);

  const openRsvpModal = (eventItem) => {
    const existingRsvp = rsvpedEvents[eventItem.id] || null;
    setModalEvent(eventItem);
    setActiveConfirmation(existingRsvp);
    setFormErrors({});
    setIsSubmitting(false);

    if (!existingRsvp) {
      setFullName('');
      setEmail('');
      setTrack(RSVP_TRACKS[0]);
    }
  };

  const closeRsvpModal = () => {
    if (isSubmitting) return;
    setModalEvent(null);
    setActiveConfirmation(null);
    setFormErrors({});
  };

  const validateForm = () => {
    const errors = {};
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      errors.fullName = 'Please enter your full name (at least 2 characters).';
    } else if (trimmedName.length > FIELD_LIMITS.name) {
      errors.fullName = `Full name must be ${FIELD_LIMITS.name} characters or fewer.`;
    }

    if (!isValidEmail(trimmedEmail)) {
      errors.email = 'Please enter a valid email address.';
    }

    if (!RSVP_TRACKS.includes(track)) {
      errors.track = 'Please select your participation track.';
    }

    return errors;
  };

  const handleRsvpSubmit = async (e) => {
    e.preventDefault();
    if (!modalEvent || isSubmitting) return;

    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      setSubmitError('');
      return;
    }

    setFormErrors({});
    setSubmitError('');
    setIsSubmitting(true);

    try {
      const result = await sendHubEmail({
        type: 'rsvp',
        name: fullName.trim(),
        email: email.trim(),
        meta: {
          eventTitle: modalEvent.title,
          eventDate: `${modalEvent.date} · ${modalEvent.time}`,
          track,
        },
      });

      const confirmation = {
        code: result.referenceId || generateConfirmationCode(modalEvent.id),
        name: fullName.trim(),
        email: email.trim(),
        track,
        reservedAt: new Date().toLocaleDateString('en-GB', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        }),
      };

      setRsvpedEvents((prev) => ({
        ...prev,
        [modalEvent.id]: confirmation,
      }));
      setActiveConfirmation(confirmation);
    } catch (err) {
      setSubmitError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const getRemainingSpots = (eventItem) => {
    const isReserved = Boolean(rsvpedEvents[eventItem.id]);
    return Math.max(0, eventItem.spotsRemaining - (isReserved ? 1 : 0));
  };

  return (
    <div className="bg-[#F8FAFC] text-[#0F172A]">
      <SEOHead
        title="Events"
        description="Conferences, monthly Accra IoT Meetups, hardware hackathons, and STEMAIDE educator workshops hosted by IoT Network Hub Africa."
        path="/events"
        ogImage="/assets/hero/hero-events.webp"
      />

      <PageHero
        eyebrow="CONFERENCES, MEETUPS & HACKATHONS"
        title="Where Africa’s Hardware Builders Demo, Ship & Connect"
        description="Join thousands of makers, embedded engineers, students, and educators across Ghana for live prototyping labs, robotics showcases, and community hardware sprints."
        image={HERO_ASSETS.events}
      >
        <a href="#featured-showcase" className="btn-primary group">
          <span>Featured Showcase</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </a>
        <a href="#event-registry" className="btn-secondary">
          <span>Browse Event Registry</span>
        </a>
      </PageHero>

      {/* Featured Showcase Card: Ghana Digital Innovation Week (EVENTS[0]) */}
      {featuredEvent && (
        <section
          id="featured-showcase"
          aria-labelledby="featured-showcase-heading"
          className="scroll-mt-24 border-b border-[#E2E8F0] bg-white py-14 lg:py-20"
        >
          <div className="container-shell">
            <Reveal direction="up">
              <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="mono-eyebrow flex items-center gap-2">
                    <Sparkles className="h-3.5 w-3.5 text-[#D97706]" aria-hidden="true" />
                    <span>FLAGSHIP EXHIBITION SPOTLIGHT</span>
                  </p>
                  <h2
                    id="featured-showcase-heading"
                    className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl"
                  >
                    Featured Showcase
                  </h2>
                </div>
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-xs font-semibold text-[#059669]">
                  <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                    <span className="animate-led-ping absolute inline-flex h-full w-full rounded-full bg-[#059669] opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#059669]" />
                  </span>
                  {featuredEvent.status}
                </span>
              </div>

              <article className="editorial-card overflow-hidden">
                <div className="grid lg:grid-cols-12">
                  {/* Main Image + 3-Photo Gallery Strip */}
                  <div className="flex flex-col border-b border-[#E2E8F0] bg-[#F8FAFC] p-4 sm:p-5 lg:col-span-7 lg:border-b-0 lg:border-r">
                    <div className="group overflow-hidden rounded-lg border border-[#E2E8F0] bg-slate-100">
                      <div className="aspect-[16/10] w-full overflow-hidden">
                        <OptimizedImage
                          asset={featuredEvent.image}
                          priority
                          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        />
                      </div>
                    </div>

                    {featuredEvent.gallery && featuredEvent.gallery.length > 0 && (
                      <div
                        className="mt-3 grid grid-cols-3 gap-3"
                        aria-label="Ghana Digital Innovation Week exhibition photo gallery"
                      >
                        {featuredEvent.gallery.map((photo, idx) => (
                          <figure
                            key={photo.src}
                            className="group relative overflow-hidden rounded-lg border border-[#E2E8F0] bg-white shadow-sm transition-colors duration-200 hover:border-sky-300"
                          >
                            <div className="aspect-[3/2] w-full overflow-hidden bg-slate-100">
                              <OptimizedImage
                                asset={photo}
                                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                              />
                            </div>
                            <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900/80 via-slate-900/45 to-transparent px-2.5 pb-1.5 pt-5">
                              <span className="block truncate font-mono text-[10px] font-semibold tracking-wider text-white">
                                EXHIBITION 0{idx + 1}
                              </span>
                            </figcaption>
                          </figure>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Featured Event Details */}
                  <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-md border border-sky-200 bg-sky-50 px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0369A1]">
                        <span className="relative flex h-2 w-2" aria-hidden="true">
                          <span className="animate-led-ping absolute inline-flex h-full w-full rounded-full bg-[#D97706] opacity-75" />
                          <span className="relative inline-flex h-2 w-2 rounded-full bg-[#D97706]" />
                        </span>
                        {featuredEvent.category}
                      </span>

                      <h3 className="mt-4 text-2xl font-bold tracking-tight text-[#0F172A]">
                        {featuredEvent.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
                        {featuredEvent.summary}
                      </p>

                      <dl className="mt-6 space-y-3 border-y border-[#E2E8F0] py-5 text-sm">
                        <div className="flex items-start gap-3">
                          <dt className="sr-only">Date</dt>
                          <Calendar
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7]"
                            aria-hidden="true"
                          />
                          <dd className="font-mono text-xs font-semibold text-[#0F172A]">
                            {featuredEvent.date}
                          </dd>
                        </div>
                        <div className="flex items-start gap-3">
                          <dt className="sr-only">Time</dt>
                          <Clock
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7]"
                            aria-hidden="true"
                          />
                          <dd className="font-mono text-xs text-[#475569]">
                            {featuredEvent.time}
                          </dd>
                        </div>
                        <div className="flex items-start gap-3">
                          <dt className="sr-only">Location</dt>
                          <MapPin
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7]"
                            aria-hidden="true"
                          />
                          <dd className="text-xs font-medium text-[#475569]">
                            {featuredEvent.location}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    <div className="mt-6 space-y-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="inline-flex items-center gap-1.5 font-mono font-semibold text-[#059669]">
                          <Users className="h-3.5 w-3.5" aria-hidden="true" />
                          {getRemainingSpots(featuredEvent)} SPOTS REMAINING
                        </span>
                        {rsvpedEvents[featuredEvent.id] && (
                          <span className="font-mono text-[11px] font-semibold text-[#475569]">
                            CODE: {rsvpedEvents[featuredEvent.id].code}
                          </span>
                        )}
                      </div>

                      {rsvpedEvents[featuredEvent.id] ? (
                        <button
                          type="button"
                          onClick={() => openRsvpModal(featuredEvent)}
                          className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-5 py-2.5 text-sm font-semibold text-[#059669] transition-colors hover:bg-emerald-100"
                        >
                          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                          <span>Seat Reserved</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => openRsvpModal(featuredEvent)}
                          className="btn-primary w-full"
                        >
                          <Ticket className="h-4 w-4" aria-hidden="true" />
                          <span>RSVP / Reserve Seat</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          </div>
        </section>
      )}

      {/* Event Registry Section with Category Filter Tabs */}
      <section
        id="event-registry"
        aria-labelledby="event-registry-heading"
        className="scroll-mt-24 py-16 lg:py-20"
      >
        <div className="container-shell">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="mono-eyebrow">EVENT REGISTRY</p>
              <h2
                id="event-registry-heading"
                className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl"
              >
                Upcoming Convenings &amp; Technical Clinics
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#475569] sm:text-base">
                Filter by format and reserve your seat directly. Walk-ins are welcome
                subject to lab bench capacity, but registered makers receive priority
                hardware kit allocation.
              </p>
            </div>

            <div className="font-mono text-xs font-semibold text-[#475569]">
              SHOWING{' '}
              <span className="text-[#0F172A]">{filteredEvents.length}</span> OF{' '}
              <span className="text-[#0F172A]">{EVENTS.length}</span> EVENTS
            </div>
          </div>

          {/* Interactive Category Filter Tabs */}
          <div
            role="group"
            aria-label="Filter events by category"
            className="mt-8 flex flex-wrap gap-2.5"
          >
            {EVENT_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              const count = categoryCounts[category] ?? 0;

              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all duration-200 ease-out active:scale-[0.98] ${
                    isActive
                      ? 'border-[#0284C7] bg-[#0284C7] text-white shadow-md shadow-sky-600/20'
                      : 'border-[#E2E8F0] bg-white text-[#475569] shadow-sm hover:-translate-y-0.5 hover:border-sky-300 hover:bg-sky-50/50 hover:text-[#0F172A]'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 font-mono text-[11px] font-semibold transition-colors duration-200 ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-slate-100 text-[#475569]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Event Registry Grid */}
          {filteredEvents.length === 0 ? (
            <div className="editorial-card mt-8 p-10 text-center">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#475569]">
                NO MATCHING SESSIONS
              </p>
              <p className="mt-2 text-base font-semibold text-[#0F172A]">
                No events found in &ldquo;{selectedCategory}&rdquo; right now.
              </p>
              <button
                type="button"
                onClick={() => setSelectedCategory('All')}
                className="btn-secondary mt-5"
              >
                Show All Events
              </button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredEvents.map((eventItem, idx) => {
                const reservation = rsvpedEvents[eventItem.id];
                const spotsLeft = getRemainingSpots(eventItem);
                const isLowSpots = spotsLeft <= 30;
                const isOpenForRsvp = /open for rsvp/i.test(eventItem.status);

                return (
                  <Reveal
                    key={eventItem.id}
                    delay={idx * 80}
                    direction="up"
                    className="flex"
                  >
                    <article className="group editorial-card-lift flex w-full flex-col overflow-hidden">
                      <div className="relative aspect-[3/2] w-full overflow-hidden bg-slate-100">
                        <OptimizedImage
                          asset={eventItem.image}
                          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        />
                        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
                          <span className="rounded-md border border-[#E2E8F0]/90 bg-white/95 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0F172A] backdrop-blur-sm">
                            {eventItem.category}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-1 flex-col p-6">
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-xs text-[#475569]">
                          <span className="inline-flex items-center gap-1.5 font-semibold text-[#0369A1]">
                            <Calendar className="h-3.5 w-3.5 text-[#0284C7]" aria-hidden="true" />
                            {eventItem.date}
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-slate-500">
                            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                            {eventItem.time}
                          </span>
                        </div>

                        <h3 className="mt-3 text-lg font-bold leading-snug tracking-tight text-[#0F172A]">
                          {eventItem.title}
                        </h3>

                        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#475569]">
                          {eventItem.summary}
                        </p>

                        <div className="mt-4 flex items-start gap-2 border-t border-slate-100 pt-4 text-xs text-[#475569]">
                          <MapPin
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400"
                            aria-hidden="true"
                          />
                          <span>{eventItem.location}</span>
                        </div>

                        <div className="mt-4 border-t border-[#E2E8F0] pt-4">
                          <div className="mb-3 flex items-center justify-between gap-2">
                            <span
                              className={`font-mono text-xs font-semibold ${
                                isLowSpots ? 'text-[#D97706]' : 'text-[#059669]'
                              }`}
                            >
                              {spotsLeft} spots left
                            </span>
                            {reservation ? (
                              <span className="font-mono text-[11px] font-semibold text-[#059669]">
                                {reservation.code}
                              </span>
                            ) : (
                              <span
                                className={`inline-flex items-center gap-1.5 font-mono text-[11px] ${
                                  isOpenForRsvp
                                    ? 'font-semibold text-[#059669]'
                                    : 'text-[#475569]'
                                }`}
                              >
                                {isOpenForRsvp && (
                                  <span
                                    className="relative flex h-2 w-2"
                                    aria-hidden="true"
                                  >
                                    <span className="animate-led-ping absolute inline-flex h-full w-full rounded-full bg-[#059669] opacity-75" />
                                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#059669]" />
                                  </span>
                                )}
                                {eventItem.status}
                              </span>
                            )}
                          </div>

                          {reservation ? (
                            <button
                              type="button"
                              onClick={() => openRsvpModal(eventItem)}
                              className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-[#059669] transition-colors hover:bg-emerald-100"
                            >
                              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                              <span>Seat Reserved</span>
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => openRsvpModal(eventItem)}
                              className="btn-primary w-full"
                            >
                              <Ticket className="h-4 w-4" aria-hidden="true" />
                              <span>RSVP / Reserve Seat</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          )}

          {/* Host or Co-Sponsor Banner */}
          <Reveal direction="up" className="mt-14">
            <div className="editorial-card relative overflow-hidden bg-white p-6 sm:p-8">
              <div
                aria-hidden="true"
                className="bg-blueprint-grid pointer-events-none absolute inset-0 opacity-40"
              />
              <div className="relative z-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
                <div>
                  <p className="mono-eyebrow">CAMPUS &amp; ECOSYSTEM HOSTING</p>
                  <h3 className="mt-1.5 text-xl font-bold text-[#0F172A]">
                    Want to host an IoT Meetup or Hardware Sprint at your campus?
                  </h3>
                  <p className="mt-1.5 max-w-2xl text-sm text-[#475569]">
                    Partner with IoT Network Hub Africa to bring microcontroller benches,
                    mentors, and demo showcases to your university or innovation hub.
                  </p>
                </div>
                <Link
                  to="/contact?category=Event%20Hosting"
                  className="btn-secondary group shrink-0"
                >
                  <span>Propose a Host Venue</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Accessible RSVP Modal Dialog */}
      {modalEvent && (
        <div
          className="animate-backdrop fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-[2px]"
          onClick={closeRsvpModal}
          role="presentation"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="rsvp-modal-title"
            aria-describedby="rsvp-modal-desc"
            className="animate-modal-pop w-full max-w-lg rounded-xl border border-[#E2E8F0] bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] px-6 py-5">
              <div>
                <p className="mono-eyebrow">
                  {activeConfirmation ? 'SEAT CONFIRMED' : 'EVENT REGISTRATION'}
                </p>
                <h2
                  id="rsvp-modal-title"
                  className="mt-1 text-lg font-bold leading-snug text-[#0F172A]"
                >
                  {modalEvent.title}
                </h2>
                <p
                  id="rsvp-modal-desc"
                  className="mt-1 font-mono text-xs text-[#475569]"
                >
                  {modalEvent.date} · {modalEvent.time}
                </p>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeRsvpModal}
                disabled={isSubmitting}
                aria-label="Close RSVP dialog"
                className="rounded-lg border border-[#E2E8F0] p-1.5 text-slate-500 transition-colors hover:bg-slate-100 hover:text-[#0F172A] disabled:opacity-50"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6">
              {activeConfirmation ? (
                <div className="space-y-5">
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#059669]"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-sm font-semibold text-emerald-950">
                          RSVP sent to {SITE_INFO.email}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-emerald-800">
                          Your seat request for {modalEvent.location} has been dispatched. Keep your confirmation code handy, or email{' '}
                          <a
                            href={`mailto:${SITE_INFO.email}`}
                            className="font-semibold underline"
                          >
                            {SITE_INFO.email}
                          </a>{' '}
                          for updates.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-canvas p-4 text-center">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                      CONFIRMATION CODE
                    </p>
                    <p className="mt-1.5 font-mono text-2xl font-bold tracking-widest text-[#0284C7]">
                      {activeConfirmation.code}
                    </p>
                  </div>

                  <dl className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white text-sm">
                    <div className="flex items-center justify-between px-4 py-2.5">
                      <dt className="text-xs text-slate-500">Attendee</dt>
                      <dd className="font-medium text-[#1E293B]">
                        {activeConfirmation.name}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between px-4 py-2.5">
                      <dt className="text-xs text-slate-500">Email</dt>
                      <dd className="font-mono text-xs text-slate-700">
                        {activeConfirmation.email}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between px-4 py-2.5">
                      <dt className="text-xs text-slate-500">Track</dt>
                      <dd className="font-mono text-xs font-semibold text-[#0369A1]">
                        {activeConfirmation.track}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between px-4 py-2.5">
                      <dt className="text-xs text-slate-500">Venue</dt>
                      <dd className="max-w-[65%] text-right text-xs text-slate-700">
                        {modalEvent.location}
                      </dd>
                    </div>
                  </dl>

                  <div className="flex justify-end pt-1">
                    <button
                      type="button"
                      onClick={closeRsvpModal}
                      className="btn-primary w-full sm:w-auto"
                    >
                      Done
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleRsvpSubmit} noValidate className="space-y-4">
                  {submitError && (
                    <div role="alert" className="rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-900">
                      <span className="font-semibold">{submitError}</span>{' '}
                      <a href={`mailto:${SITE_INFO.email}`} className="font-semibold underline">
                        {SITE_INFO.email}
                      </a>
                    </div>
                  )}
                  <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-canvas px-3.5 py-2.5 text-xs">
                    <span className="inline-flex items-center gap-1.5 text-slate-600">
                      <MapPin className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                      <span className="truncate">{modalEvent.location}</span>
                    </span>
                    <span className="shrink-0 font-mono font-semibold text-[#059669]">
                      {getRemainingSpots(modalEvent)} spots
                    </span>
                  </div>

                  <div>
                    <label
                      htmlFor="rsvp-name"
                      className="block text-sm font-semibold text-slate-800"
                    >
                      Full Name <span className="text-rose-600">*</span>
                    </label>
                    <input
                      ref={nameInputRef}
                      id="rsvp-name"
                      name="fullName"
                      type="text"
                      required
                      maxLength={FIELD_LIMITS.name}
                      autoComplete="name"
                      placeholder="e.g. Kwame Mensah"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (formErrors.fullName) {
                          setFormErrors((prev) => ({ ...prev, fullName: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(formErrors.fullName)}
                      aria-describedby={formErrors.fullName ? 'rsvp-name-error' : undefined}
                      className={`mt-1.5 block w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#1E293B] placeholder:text-slate-400 ${
                        formErrors.fullName
                          ? 'border-rose-500 focus:border-rose-500'
                          : 'border-slate-300 focus:border-[#0284C7]'
                      }`}
                    />
                    {formErrors.fullName && (
                      <p
                        id="rsvp-name-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-rose-600"
                      >
                        {formErrors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="rsvp-email"
                      className="block text-sm font-semibold text-slate-800"
                    >
                      Email Address <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="rsvp-email"
                      name="email"
                      type="email"
                      required
                      maxLength={FIELD_LIMITS.email}
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (formErrors.email) {
                          setFormErrors((prev) => ({ ...prev, email: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(formErrors.email)}
                      aria-describedby={formErrors.email ? 'rsvp-email-error' : undefined}
                      className={`mt-1.5 block w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#1E293B] placeholder:text-slate-400 ${
                        formErrors.email
                          ? 'border-rose-500 focus:border-rose-500'
                          : 'border-slate-300 focus:border-[#0284C7]'
                      }`}
                    />
                    {formErrors.email && (
                      <p
                        id="rsvp-email-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-rose-600"
                      >
                        {formErrors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="rsvp-track"
                      className="block text-sm font-semibold text-slate-800"
                    >
                      Participation Track <span className="text-rose-600">*</span>
                    </label>
                    <select
                      id="rsvp-track"
                      name="track"
                      value={track}
                      onChange={(e) => setTrack(e.target.value)}
                      className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#1E293B] focus:border-[#0284C7]"
                    >
                      {RSVP_TRACKS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-col-reverse gap-2.5 border-t border-slate-200 pt-5 sm:flex-row sm:justify-end">
                    <button
                      type="button"
                      onClick={closeRsvpModal}
                      disabled={isSubmitting}
                      className="btn-secondary"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-primary"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2
                            className="h-4 w-4 animate-spin"
                            aria-hidden="true"
                          />
                          <span>Reserving Seat...</span>
                        </>
                      ) : (
                        <>
                          <Ticket className="h-4 w-4" aria-hidden="true" />
                          <span>Confirm RSVP</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
