import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  Send,
} from 'lucide-react';
import SEOHead from '../components/SEOHead';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import { HERO_ASSETS } from '../data/assets';
import { SITE_INFO } from '../data/siteData';
import { FIELD_LIMITS, isValidEmail } from '../utils/validation';
import { sendHubEmail } from '../utils/sendEmail';

const INQUIRY_CATEGORIES = [
  'General',
  'Partnership',
  'STEMAIDE Program',
  'Volunteer / Mentor',
  'Media',
];

const PHONE_REGEX = /^[+]?[\d\s()-]{7,20}$/;
const MIN_MESSAGE_LENGTH = FIELD_LIMITS.messageMin;

function resolveCategoryFromParam(rawParam) {
  if (!rawParam) return 'General';
  const normalized = rawParam.trim().toLowerCase();
  const match = INQUIRY_CATEGORIES.find(
    (category) => category.toLowerCase() === normalized,
  );
  return match || 'General';
}

function generateReferenceId() {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `INH-2026-${randomDigits}`;
}

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialCategory = resolveCategoryFromParam(searchParams.get('category'));

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    organization: '',
    category: initialCategory,
    message: '',
    website: '',
  });
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState(null);

  const errorSummaryRef = useRef(null);
  const submitTimerRef = useRef(null);

  useEffect(() => {
    const paramCategory = searchParams.get('category');
    if (paramCategory) {
      setFormData((prev) => ({
        ...prev,
        category: resolveCategoryFromParam(paramCategory),
      }));
    }
  }, [searchParams]);

  useEffect(() => {
    return () => {
      if (submitTimerRef.current) {
        clearTimeout(submitTimerRef.current);
      }
    };
  }, []);

  const validateForm = (values) => {
    const nextErrors = {};
    const name = values.fullName.trim();
    const email = values.email.trim();
    const phone = values.phone.trim();
    const org = values.organization.trim();
    const msg = values.message.trim();

    if (!name) {
      nextErrors.fullName = 'Full name is required.';
    } else if (name.length > FIELD_LIMITS.name) {
      nextErrors.fullName = `Full name must be ${FIELD_LIMITS.name} characters or fewer.`;
    }

    if (!email) {
      nextErrors.email = 'Email address is required.';
    } else if (!isValidEmail(email)) {
      nextErrors.email = 'Enter a valid email address (e.g., name@domain.org).';
    }

    if (phone && (phone.length > FIELD_LIMITS.phone || !PHONE_REGEX.test(phone))) {
      nextErrors.phone =
        'Enter a valid phone number (7–20 digits, spaces, parentheses, or + prefix).';
    }

    if (org.length > FIELD_LIMITS.organization) {
      nextErrors.organization = `Organization must be ${FIELD_LIMITS.organization} characters or fewer.`;
    }

    if (!INQUIRY_CATEGORIES.includes(values.category)) {
      nextErrors.category = 'Select a valid inquiry category.';
    }

    if (!msg) {
      nextErrors.message = 'Please enter a message describing your inquiry.';
    } else if (msg.length < MIN_MESSAGE_LENGTH) {
      nextErrors.message = `Message must be at least ${MIN_MESSAGE_LENGTH} characters (currently ${msg.length}).`;
    } else if (msg.length > FIELD_LIMITS.messageMax) {
      nextErrors.message = `Message must be ${FIELD_LIMITS.messageMax} characters or fewer.`;
    }

    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitError('');
      requestAnimationFrame(() => {
        errorSummaryRef.current?.focus();
      });
      return;
    }

    setErrors({});
    setSubmitError('');
    setIsSubmitting(true);

    try {
      const result = await sendHubEmail({
        type: 'contact',
        name: formData.fullName.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        organization: formData.organization.trim(),
        category: formData.category,
        message: formData.message.trim(),
        website: formData.website,
      });

      setSubmittedRecord({
        referenceId: result.referenceId || generateReferenceId(),
        submittedAt: new Date().toLocaleString('en-GB', {
          dateStyle: 'medium',
          timeStyle: 'short',
          timeZone: 'GMT',
        }),
        fullName: formData.fullName.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        organization: formData.organization.trim(),
        category: formData.category,
        message: formData.message.trim(),
      });
    } catch (err) {
      setSubmitError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      organization: '',
      category: resolveCategoryFromParam(searchParams.get('category')),
      message: '',
      website: '',
    });
    setErrors({});
    setSubmitError('');
    setSubmittedRecord(null);
  };

  const errorEntries = Object.entries(errors);
  const messageLength = formData.message.trim().length;
  const messageMeetsMin = messageLength >= MIN_MESSAGE_LENGTH;
  const messageProgress = Math.min(
    100,
    Math.round((messageLength / MIN_MESSAGE_LENGTH) * 100),
  );

  const socialLinks = [
    { label: 'Telegram', handle: '@iotnetworkhub', href: SITE_INFO.socials.telegram },
    { label: 'Twitter / X', handle: '@iotnetworkhub', href: SITE_INFO.socials.twitter },
    { label: 'Instagram', handle: '@iotnetworkhub', href: SITE_INFO.socials.instagram },
    { label: 'Facebook', handle: '@IoTNetworkHub', href: SITE_INFO.socials.facebook },
    { label: 'LinkedIn', handle: 'IoT Network Hub Africa', href: SITE_INFO.socials.linkedin },
  ];

  return (
    <div className="bg-canvas">
      <SEOHead
        title="Contact"
        description="Contact IoT Network Hub Africa's North Ridge, Accra Secretariat for institutional partnerships, STEMAIDE school labs, volunteering, media inquiries, or community support."
        path="/contact"
        ogImage="/assets/hero/hero-hardware.webp"
      />

      <PageHero
        eyebrow="ACCRA SECRETARIAT & DISPATCH"
        title="Get in Touch With IoT Network Hub Africa"
        description="Reach our coordination team in North Ridge, Accra for institutional partnerships, STEMAIDE school lab deployments, technical volunteering, media requests, and general community inquiries."
        image={HERO_ASSETS.hardware}
      />

      <section
        aria-label="Secretariat details and contact form"
        className="py-14 lg:py-20"
      >
        <div className="container-shell">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            {/* Left Column: North Ridge, Accra Secretariat Card */}
            <Reveal direction="left" className="lg:col-span-5">
              <aside
                aria-labelledby="secretariat-heading"
                className="editorial-card p-6 sm:p-8"
              >
                <div className="border-b border-slate-200 pb-5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="mono-eyebrow">HEADQUARTERS</p>
                      <h2
                        id="secretariat-heading"
                        className="mt-1 text-xl font-bold tracking-tight text-slate-900"
                      >
                        North Ridge, Accra Secretariat
                      </h2>
                    </div>
                    <span className="shrink-0 rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#059669]">
                      ACCRA, GH
                    </span>
                  </div>
                  <div className="mt-3.5 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/80 px-3 py-1">
                    <span className="relative flex h-2 w-2" aria-hidden="true">
                      <span className="animate-led-ping absolute inline-flex h-full w-full rounded-full bg-[#059669] opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-[#059669]" />
                    </span>
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#059669]">
                      Secretariat Active · GMT
                    </span>
                  </div>
                </div>

                <dl className="mt-6 space-y-5">
                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-[#F8FAFC] text-[#0284C7]">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        Location & GhanaPostGPS
                      </dt>
                      <dd className="mt-1 text-sm font-semibold text-slate-900">
                        {SITE_INFO.location}
                      </dd>
                      <dd className="mt-1 inline-flex rounded border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-xs font-semibold text-slate-700">
                        GhanaPostGPS: {SITE_INFO.digitalAddress}
                      </dd>
                    </div>
                  </div>

                  <div className="group flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-[#F8FAFC] text-[#0284C7] transition-colors duration-200 group-hover:border-sky-200 group-hover:bg-sky-50">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        Telephone
                      </dt>
                      <dd className="mt-1">
                        <a
                          href={`tel:${SITE_INFO.phone.replace(/\s+/g, '')}`}
                          className="inline-flex items-center rounded-md px-1.5 py-0.5 -mx-1.5 font-mono text-sm font-semibold text-slate-900 transition-all duration-200 hover:bg-sky-50 hover:text-[#0284C7]"
                        >
                          {SITE_INFO.phone}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="group flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-[#F8FAFC] text-[#0284C7] transition-colors duration-200 group-hover:border-sky-200 group-hover:bg-sky-50">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        Electronic Mail
                      </dt>
                      <dd className="mt-1 space-y-1">
                        <a
                          href={`mailto:${SITE_INFO.email}`}
                          className="inline-block rounded-md px-1.5 py-0.5 -mx-1.5 text-sm font-semibold text-slate-900 transition-all duration-200 hover:bg-sky-50 hover:text-[#0284C7]"
                        >
                          {SITE_INFO.email}
                        </a>
                        <p className="text-xs text-slate-600">
                          All general, partnership, STEMAIDE &amp; media inquiries.
                        </p>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-[#F8FAFC] text-[#D97706]">
                      <Clock className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        Office Hours
                      </dt>
                      <dd className="mt-1 font-mono text-sm font-semibold text-slate-900">
                        Mon–Fri 09:00–17:00 GMT
                      </dd>
                      <dd className="mt-0.5 text-xs text-slate-600">
                        Typical dispatch response within 1–2 business days.
                      </dd>
                    </div>
                  </div>
                </dl>

                {/* Social Links */}
                <div className="mt-8 border-t border-slate-200 pt-6">
                  <div className="flex items-center justify-between">
                    <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Official Channels
                    </p>
                    <span className="font-mono text-xs font-medium text-[#0369A1]">
                      @iotnetworkhub
                    </span>
                  </div>
                  <ul className="mt-3 grid grid-cols-2 gap-2">
                    {socialLinks.map((social) => (
                      <li key={social.label}>
                        <a
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-center justify-between rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-xs font-semibold text-slate-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0284C7] hover:bg-white hover:text-[#0284C7] hover:shadow-sm"
                        >
                          <span>{social.label}</span>
                          <ExternalLink
                            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </aside>
            </Reveal>

            {/* Right Column: Controlled Contact Form / Success Confirmation */}
            <Reveal direction="up" className="lg:col-span-7">
              <div className="editorial-card p-6 sm:p-8">
                {submittedRecord ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="animate-modal-pop"
                  >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-5">
                    <div className="flex items-center gap-2.5 text-[#059669]">
                      <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                      <span className="font-mono text-xs font-semibold uppercase tracking-wider">
                        Dispatched to {SITE_INFO.email}
                      </span>
                    </div>
                    <span className="rounded-md border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-xs font-bold text-[#059669]">
                      {submittedRecord.referenceId}
                    </span>
                  </div>

                  <h2 className="mt-5 text-2xl font-bold tracking-tight text-slate-900">
                    We have received your message, {submittedRecord.fullName}.
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                    Your inquiry has been delivered to{' '}
                    <a
                      href={`mailto:${SITE_INFO.email}`}
                      className="font-semibold text-[#0284C7] hover:underline"
                    >
                      {SITE_INFO.email}
                    </a>{' '}
                    ({submittedRecord.category} desk, Accra Secretariat). Keep your reference ID below for follow-ups.
                  </p>

                  <dl className="mt-6 grid gap-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 sm:grid-cols-2">
                    <div>
                      <dt className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        Reference ID
                      </dt>
                      <dd className="mt-1 font-mono text-base font-bold text-[#059669]">
                        {submittedRecord.referenceId}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        Timestamp (GMT)
                      </dt>
                      <dd className="mt-1 font-mono text-sm font-medium text-slate-700">
                        {submittedRecord.submittedAt} GMT
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        Category
                      </dt>
                      <dd className="mt-1 text-sm font-semibold text-slate-900">
                        {submittedRecord.category}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        Reply-To Email
                      </dt>
                      <dd className="mt-1 text-sm font-semibold text-slate-900">
                        {submittedRecord.email}
                      </dd>
                    </div>
                    {submittedRecord.organization && (
                      <div>
                        <dt className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                          Organization / School
                        </dt>
                        <dd className="mt-1 text-sm text-slate-700">
                          {submittedRecord.organization}
                        </dd>
                      </div>
                    )}
                    {submittedRecord.phone && (
                      <div>
                        <dt className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                          Phone Number
                        </dt>
                        <dd className="mt-1 font-mono text-sm text-slate-700">
                          {submittedRecord.phone}
                        </dd>
                      </div>
                    )}
                    <div className="sm:col-span-2 border-t border-slate-200 pt-3">
                      <dt className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        Message Summary
                      </dt>
                      <dd className="mt-1 whitespace-pre-line text-sm leading-relaxed text-slate-700">
                        {submittedRecord.message}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="btn-primary"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      Send Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <div>
                  <div className="border-b border-slate-200 pb-5">
                    <p className="mono-eyebrow">DIRECT INQUIRY FORM</p>
                    <h2 className="mt-1 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                      Dispatch a Message to Our Team
                    </h2>
                    <p className="mt-1.5 text-sm text-slate-600">
                      Fields marked with <span className="text-red-600">*</span> are required.
                    </p>
                  </div>

                  {/* Top Error Summary Alert */}
                  {errorEntries.length > 0 && (
                    <div
                      ref={errorSummaryRef}
                      tabIndex={-1}
                      role="alert"
                      aria-labelledby="form-error-summary-heading"
                      className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-red-900"
                    >
                      <div className="flex items-start gap-3">
                        <AlertCircle
                          className="mt-0.5 h-5 w-5 shrink-0 text-red-600"
                          aria-hidden="true"
                        />
                        <div>
                          <h3
                            id="form-error-summary-heading"
                            className="text-sm font-bold"
                          >
                            Please fix {errorEntries.length}{' '}
                            {errorEntries.length === 1 ? 'issue' : 'issues'} before submitting:
                          </h3>
                          <ul className="mt-2 list-disc space-y-1 pl-5 text-xs sm:text-sm">
                            {errorEntries.map(([field, msg]) => (
                              <li key={field}>
                                <a
                                  href={`#contact-${field}`}
                                  className="underline hover:text-red-700"
                                >
                                  {msg}
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}

                  {submitError && (
                    <div
                      role="alert"
                      className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900"
                    >
                      <div className="flex items-start gap-2.5">
                        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
                        <div>
                          <p className="font-semibold">{submitError}</p>
                          <p className="mt-1 text-xs">
                            You can also reach us directly at{' '}
                            <a href={`mailto:${SITE_INFO.email}`} className="font-semibold underline">
                              {SITE_INFO.email}
                            </a>
                            .
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="mt-6 space-y-5"
                  >
                    <input
                      type="text"
                      name="website"
                      value={formData.website}
                      onChange={handleChange}
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      className="hidden"
                    />
                    <div className="grid gap-5 sm:grid-cols-2">
                      {/* Full Name */}
                      <div>
                        <label
                          htmlFor="contact-fullName"
                          className="block text-sm font-semibold text-slate-900"
                        >
                          Full Name <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="contact-fullName"
                          name="fullName"
                          type="text"
                          required
                          maxLength={FIELD_LIMITS.name}
                          autoComplete="name"
                          value={formData.fullName}
                          onChange={handleChange}
                          aria-invalid={Boolean(errors.fullName)}
                          aria-describedby={
                            errors.fullName ? 'contact-fullName-error' : undefined
                          }
                          placeholder="e.g., Kwame Boateng"
                          className={`mt-1.5 w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 ${
                            errors.fullName ? 'border-red-500' : 'border-slate-300'
                          }`}
                        />
                        {errors.fullName && (
                          <p
                            id="contact-fullName-error"
                            className="mt-1.5 flex items-center gap-1 text-xs text-red-600"
                          >
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            {errors.fullName}
                          </p>
                        )}
                      </div>

                      {/* Email Address */}
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-sm font-semibold text-slate-900"
                        >
                          Email Address <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          required
                          maxLength={FIELD_LIMITS.email}
                          autoComplete="email"
                          value={formData.email}
                          onChange={handleChange}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={
                            errors.email ? 'contact-email-error' : undefined
                          }
                          placeholder="you@organization.org"
                          className={`mt-1.5 w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 ${
                            errors.email ? 'border-red-500' : 'border-slate-300'
                          }`}
                        />
                        {errors.email && (
                          <p
                            id="contact-email-error"
                            className="mt-1.5 flex items-center gap-1 text-xs text-red-600"
                          >
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      {/* Phone Number */}
                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-sm font-semibold text-slate-900"
                        >
                          Phone Number{' '}
                          <span className="font-normal text-slate-500">(optional)</span>
                        </label>
                        <input
                          id="contact-phone"
                          name="phone"
                          type="tel"
                          maxLength={FIELD_LIMITS.phone}
                          autoComplete="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={
                            errors.phone ? 'contact-phone-error' : undefined
                          }
                          placeholder="+233 54 000 0000"
                          className={`mt-1.5 w-full rounded-lg border bg-white px-3.5 py-2.5 font-mono text-sm text-slate-900 placeholder:font-sans placeholder:text-slate-400 ${
                            errors.phone ? 'border-red-500' : 'border-slate-300'
                          }`}
                        />
                        {errors.phone && (
                          <p
                            id="contact-phone-error"
                            className="mt-1.5 flex items-center gap-1 text-xs text-red-600"
                          >
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            {errors.phone}
                          </p>
                        )}
                      </div>

                      {/* Organization / School */}
                      <div>
                        <label
                          htmlFor="contact-organization"
                          className="block text-sm font-semibold text-slate-900"
                        >
                          Organization / School{' '}
                          <span className="font-normal text-slate-500">(optional)</span>
                        </label>
                        <input
                          id="contact-organization"
                          name="organization"
                          type="text"
                          maxLength={FIELD_LIMITS.organization}
                          autoComplete="organization"
                          value={formData.organization}
                          onChange={handleChange}
                          placeholder="e.g., Accra High School or Tech Corp"
                          className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400"
                        />
                      </div>
                    </div>

                    {/* Inquiry Category */}
                    <div>
                      <label
                        htmlFor="contact-category"
                        className="block text-sm font-semibold text-slate-900"
                      >
                        Inquiry Category <span className="text-red-600">*</span>
                      </label>
                      <select
                        id="contact-category"
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.category)}
                        aria-describedby={
                          errors.category ? 'contact-category-error' : undefined
                        }
                        className={`mt-1.5 w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 ${
                          errors.category ? 'border-red-500' : 'border-slate-300'
                        }`}
                      >
                        {INQUIRY_CATEGORIES.map((category) => (
                          <option key={category} value={category}>
                            {category}
                          </option>
                        ))}
                      </select>
                      {errors.category && (
                        <p
                          id="contact-category-error"
                          className="mt-1.5 flex items-center gap-1 text-xs text-red-600"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          {errors.category}
                        </p>
                      )}
                    </div>

                    {/* Message */}
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <label
                          htmlFor="contact-message"
                          className="block text-sm font-semibold text-slate-900"
                        >
                          Message <span className="text-red-600">*</span>
                        </label>
                        <span
                          aria-live="polite"
                          className={`font-mono text-xs font-semibold transition-colors duration-200 ${
                            messageMeetsMin ? 'text-[#059669]' : 'text-slate-500'
                          }`}
                        >
                          {messageLength} / {MIN_MESSAGE_LENGTH} min chars
                        </span>
                      </div>
                      <div
                        aria-hidden="true"
                        className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-slate-200"
                      >
                        <div
                          style={{ width: `${messageProgress}%` }}
                          className={`h-full rounded-full transition-all duration-300 ease-out ${
                            messageMeetsMin ? 'bg-[#059669]' : 'bg-[#0284C7]'
                          }`}
                        />
                      </div>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={5}
                        required
                        maxLength={FIELD_LIMITS.messageMax}
                        value={formData.message}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={
                          errors.message
                            ? 'contact-message-error'
                            : 'contact-message-hint'
                        }
                        placeholder="Share details about your partnership proposal, school lab requirements, mentorship interest, or question..."
                        className={`mt-1.5 w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 ${
                          errors.message ? 'border-red-500' : 'border-slate-300'
                        }`}
                      />
                      {errors.message ? (
                        <p
                          id="contact-message-error"
                          className="mt-1.5 flex items-center gap-1 text-xs text-red-600"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          {errors.message}
                        </p>
                      ) : (
                        <p
                          id="contact-message-hint"
                          className="mt-1.5 text-xs text-slate-500"
                        >
                          Include timelines, target location, or participant counts if relevant.
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                        ROUTED TO: {formData.category.toUpperCase()} DESK
                      </p>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="btn-primary min-w-[200px]"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2
                              className="h-4 w-4 animate-spin"
                              aria-hidden="true"
                            />
                            Dispatching Inquiry...
                          </>
                        ) : (
                          <>
                            <Send className="h-4 w-4" aria-hidden="true" />
                            Dispatch Inquiry
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                </div>
              )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
