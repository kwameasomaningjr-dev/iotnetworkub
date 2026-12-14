import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Blocks,
  Bot,
  BrainCircuit,
  Building2,
  Calendar,
  Clock,
  Cpu,
  Glasses,
  MapPin,
  Radio,
  Users,
} from 'lucide-react';
import SEOHead from '../components/SEOHead';
import OptimizedImage from '../components/OptimizedImage';
import MetricStrip from '../components/MetricStrip';
import Reveal from '../components/Reveal';
import CircuitBackdrop from '../components/CircuitBackdrop';
import {
  EVENTS,
  FEATURED_PARTNER_LOGOS,
  INITIATIVES,
  TECH_PILLARS,
} from '../data/siteData';
import { HERO_ASSETS } from '../data/assets';

const PILLAR_ICONS = {
  iot: Cpu,
  ai: BrainCircuit,
  robotics: Bot,
  '5g': Radio,
  blockchain: Blocks,
  vrar: Glasses,
};

export default function HomePage() {
  const flagshipInitiatives = INITIATIVES.slice(0, 3);
  const featuredEvent = EVENTS[0];

  return (
    <>
      <SEOHead
        title=""
        description="IoT Network Hub Africa is an impact-driven African tech hub in Accra with 50,000+ Hub reach across 20+ countries (175,000+ combined with STEMAIDE & Yamoransa Labs) advancing IoT, AI, Robotics, 5G, Blockchain, and VR/AR."
        path="/"
        ogImage="/assets/og-share.webp"
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[#E2E8F0] bg-white bg-blueprint-grid">
        <CircuitBackdrop className="absolute right-0 top-0 h-full w-full max-w-3xl opacity-55" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white via-white/90 to-white/40"
        />

        <div className="container-shell relative z-10 py-12 sm:py-16 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#E2E8F0] bg-white/95 px-3.5 py-1.5 shadow-sm backdrop-blur-sm">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="animate-led-ping absolute inline-flex h-full w-full rounded-full bg-[#059669]" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#059669]" />
                </span>
                <p className="mono-eyebrow text-[11px] tracking-[0.12em] text-[#0369A1]">
                  ACCRA, GHANA · 20+ COUNTRIES · 50,000+ HUB REACH
                </p>
              </div>

              <h1 className="mt-5 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl lg:text-5xl lg:leading-[1.08]">
                Empowering Young Africans Through Emerging &amp; Exponential
                Technologies
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#475569] sm:text-lg">
                From hands-on microcontroller labs to continental innovation
                showcases, we equip students, makers, and engineers across
                Africa to build real-world systems in IoT, Embedded AI,
                Robotics, 5G, Blockchain, and VR/AR.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link to="/join" className="btn-primary group">
                  Join the Community
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
                <Link to="/partners" className="btn-secondary group">
                  Partner With Us
                  <ArrowRight
                    className="h-4 w-4 text-[#475569] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#0284C7]"
                    aria-hidden="true"
                  />
                </Link>
              </div>

              <dl className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-[#E2E8F0] pt-5 font-mono text-xs text-[#475569]">
                <div className="flex items-center gap-1.5">
                  <dt className="sr-only">Primary Focus</dt>
                  <dd className="font-semibold text-[#0F172A]">6 CORE PILLARS</dd>
                </div>
                <div className="flex items-center gap-1.5">
                  <dt className="sr-only">Hardware Program</dt>
                  <dd>STEMAIDE SCHOOL LABS</dd>
                </div>
                <div className="flex items-center gap-1.5">
                  <dt className="sr-only">Headquarters</dt>
                  <dd>GI-KACE · ACCRA, GHANA</dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-6">
              <figure className="group overflow-hidden rounded-xl border border-[#E2E8F0] bg-white shadow-sm transition-shadow duration-300 hover:shadow-md">
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100">
                  <OptimizedImage
                    asset={HERO_ASSETS.home}
                    priority
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    sizes="(min-width: 1024px) 50vw, 100vw"
                  />
                  <div className="animate-float-subtle pointer-events-none absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-lg border border-[#E2E8F0] bg-white/95 px-3 py-1.5 font-mono text-[11px] font-semibold tracking-wider text-[#0F172A] shadow-md backdrop-blur-sm">
                    <span className="relative flex h-2 w-2" aria-hidden="true">
                      <span className="animate-led-ping absolute inline-flex h-full w-full rounded-full bg-[#059669]" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-[#059669]" />
                    </span>
                    LIVE LABS · ACCRA, GH
                  </div>
                </div>
                <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 font-mono text-[11px] text-[#475569]">
                  <span className="inline-flex items-center gap-2 font-semibold text-[#0F172A]">
                    <span
                      className="h-2 w-2 rounded-full bg-[#059669]"
                      aria-hidden="true"
                    />
                    FIELD TELEMETRY // ACCRA HARDWARE LAB
                  </span>
                  <span className="text-[#475569]">
                    KIT: AUTONOMOUS ROVER · ESP32 · STEMAIDE
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Metrics Strip */}
      <MetricStrip />

      {/* Recognition & Media Trust Strip (2018–2025) */}
      <section
        aria-label="Global recognition and media features"
        className="border-b border-[#E2E8F0] bg-[#F8FAFC]"
      >
        <div className="container-shell py-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#475569]">
              RECOGNISED SINCE 2018
            </span>
            <ul className="flex flex-wrap items-center gap-2 sm:gap-2.5">
              {[
                'Forbes Africa · The 100 Issues',
                'BBC Featured (2022 · 2025)',
                'UNDP AI4DEV Top 50',
                'UNICEF StartUp Lab',
                'Top 40 AI 2025',
              ].map((badge) => (
                <li
                  key={badge}
                  className="rounded-md border border-[#E2E8F0] bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-[#0F172A] shadow-xs"
                >
                  {badge}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Flagship Initiatives Preview */}
      <section
        aria-labelledby="flagship-initiatives-heading"
        className="bg-[#F8FAFC] py-16 lg:py-20"
      >
        <div className="container-shell">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="mono-eyebrow">FLAGSHIP INITIATIVES</p>
              <h2
                id="flagship-initiatives-heading"
                className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl"
              >
                Programs Turning Curiosity Into Working Hardware
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#475569]">
                Structured pathways connecting classroom learners, monthly maker
                sprints, and women in systems engineering.
              </p>
            </div>
            <Link
              to="/initiatives"
              className="group inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#0284C7] transition-colors hover:text-[#0369A1]"
            >
              View All Initiatives
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {flagshipInitiatives.map((initiative, idx) => (
              <Reveal
                key={initiative.id}
                delay={idx * 90}
                direction="up"
                className="h-full"
              >
                <article className="editorial-card-lift group flex h-full flex-col overflow-hidden">
                  <div className="aspect-[3/2] w-full overflow-hidden border-b border-[#E2E8F0] bg-slate-100">
                    <OptimizedImage
                      asset={initiative.image}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      sizes="(min-width: 768px) 33vw, 100vw"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <span className="inline-flex w-fit items-center rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0369A1]">
                      {initiative.badge}
                    </span>
                    <h3 className="mt-3 text-xl font-bold tracking-tight text-[#0F172A]">
                      {initiative.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#0F172A]/80">
                      {initiative.subtitle}
                    </p>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-[#475569]">
                      {initiative.summary}
                    </p>
                    <div className="mt-6 border-t border-[#E2E8F0] pt-4">
                      <Link
                        to={`/initiatives#${initiative.id}`}
                        className="group/link inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284C7] transition-colors hover:text-[#0369A1]"
                      >
                        Explore {initiative.title}
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 group-hover/link:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6 Core Tech Pillars Grid */}
      <section
        aria-labelledby="tech-pillars-heading"
        className="border-y border-[#E2E8F0] bg-white py-16 lg:py-20"
      >
        <div className="container-shell">
          <div className="max-w-2xl">
            <p className="mono-eyebrow">TECHNICAL DOMAINS</p>
            <h2
              id="tech-pillars-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl"
            >
              Six Core Emerging Technology Pillars
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#475569]">
              Our workshops, open-source labs, and student prototypes span the
              full stack of connected hardware and exponential software.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {TECH_PILLARS.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[pillar.id] || Cpu;
              return (
                <Reveal
                  key={pillar.id}
                  delay={idx * 70}
                  direction="up"
                  className="h-full"
                >
                  <article className="editorial-card-lift group relative flex h-full flex-col overflow-hidden p-6">
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-[#0284C7] transition-transform duration-300 ease-out group-hover:scale-x-100"
                    />
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0369A1]">
                        {pillar.code}
                      </span>
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] transition-colors duration-200 group-hover:border-[#0284C7]/40 group-hover:bg-[#E0F2FE] group-hover:text-[#0284C7]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                    </div>

                    <h3 className="mt-4 text-lg font-bold tracking-tight text-[#0F172A]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[#475569]">
                      {pillar.summary}
                    </p>

                    <ul
                      aria-label={`${pillar.title} focus areas`}
                      className="mt-5 flex flex-wrap gap-1.5 border-t border-[#E2E8F0] pt-4"
                    >
                      {pillar.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 font-mono text-[11px] font-medium text-[#475569] transition-colors duration-200 group-hover:border-sky-200 group-hover:text-[#0F172A]"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Exhibition Strip */}
      {featuredEvent && (
        <section
          aria-labelledby="featured-exhibition-heading"
          className="bg-[#F8FAFC] py-16 lg:py-20"
        >
          <div className="container-shell">
            <Reveal direction="up">
              <div className="editorial-card-lift group overflow-hidden">
                <div className="grid lg:grid-cols-12">
                  <div className="relative overflow-hidden border-b border-[#E2E8F0] bg-slate-100 lg:col-span-5 lg:border-b-0 lg:border-r">
                    <div className="aspect-[3/2] h-full w-full overflow-hidden lg:aspect-auto">
                      <OptimizedImage
                        asset={featuredEvent.image}
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        sizes="(min-width: 1024px) 42vw, 100vw"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-7 lg:p-10">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-2 rounded-md border border-amber-200 bg-amber-50 px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#D97706]">
                        <span className="relative flex h-2 w-2" aria-hidden="true">
                          <span className="animate-led-ping absolute inline-flex h-full w-full rounded-full bg-[#D97706]" />
                          <span className="relative inline-flex h-2 w-2 rounded-full bg-[#D97706]" />
                        </span>
                        {featuredEvent.status}
                      </span>
                      <span className="font-mono text-xs font-medium text-[#475569]">
                        {featuredEvent.category}
                      </span>
                    </div>

                    <h2
                      id="featured-exhibition-heading"
                      className="mt-4 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl"
                    >
                      {featuredEvent.title}
                    </h2>

                    <p className="mt-3 text-base leading-relaxed text-[#475569]">
                      {featuredEvent.summary}
                    </p>

                    <dl className="mt-6 grid gap-3 border-y border-[#E2E8F0] py-4 font-mono text-xs text-[#0F172A] sm:grid-cols-3">
                      <div className="flex items-center gap-2">
                        <Calendar
                          className="h-4 w-4 shrink-0 text-[#0284C7]"
                          aria-hidden="true"
                        />
                        <div>
                          <dt className="sr-only">Date</dt>
                          <dd>{featuredEvent.date}</dd>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock
                          className="h-4 w-4 shrink-0 text-[#0284C7]"
                          aria-hidden="true"
                        />
                        <div>
                          <dt className="sr-only">Time</dt>
                          <dd>{featuredEvent.time}</dd>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin
                          className="h-4 w-4 shrink-0 text-[#059669]"
                          aria-hidden="true"
                        />
                        <div>
                          <dt className="sr-only">Location</dt>
                          <dd className="truncate">{featuredEvent.location}</dd>
                        </div>
                      </div>
                    </dl>

                    <div className="mt-6 flex flex-wrap items-center gap-4">
                      <Link to="/events" className="btn-primary group/cta">
                        Explore Events &amp; Showcase
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-200 group-hover/cta:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#475569]">
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-[#059669]"
                          aria-hidden="true"
                        />
                        {featuredEvent.spotsRemaining} exhibition passes open
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* Institutional Partners Strip */}
      <section
        aria-labelledby="partners-strip-heading"
        className="border-y border-[#E2E8F0] bg-white py-16 lg:py-20"
      >
        <div className="container-shell">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="mono-eyebrow">ECOSYSTEM ALLIANCES</p>
              <h2
                id="partners-strip-heading"
                className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl"
              >
                Trusted by Public, Academic &amp; Global Industry Partners
              </h2>
            </div>
            <Link
              to="/partners"
              className="group inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#0284C7] transition-colors hover:text-[#0369A1]"
            >
              View Full Partner Ecosystem
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div
            className="marquee-viewport mt-10 py-2"
            aria-label="Featured institutional partners"
          >
            <div className="marquee-track">
              <ul className="flex shrink-0 items-center gap-4 pr-4">
                {FEATURED_PARTNER_LOGOS.map((partner) => (
                  <li
                    key={partner.name}
                    className="group flex h-24 w-44 shrink-0 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-md sm:w-48"
                  >
                    <OptimizedImage
                      asset={partner.logo}
                      altOverride={partner.name}
                      className="max-h-12 w-auto object-contain opacity-90 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0"
                    />
                  </li>
                ))}
              </ul>
              <ul
                aria-hidden="true"
                className="flex shrink-0 items-center gap-4 pr-4"
              >
                {FEATURED_PARTNER_LOGOS.map((partner) => (
                  <li
                    key={`${partner.name}-dup`}
                    className="group flex h-24 w-44 shrink-0 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-md sm:w-48"
                  >
                    <OptimizedImage
                      asset={partner.logo}
                      altOverride=""
                      className="max-h-12 w-auto object-contain opacity-90 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0"
                    />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Dual-Track Conversion Banner */}
      <section
        aria-labelledby="conversion-banner-heading"
        className="relative overflow-hidden bg-[#F8FAFC] bg-hardware-grid py-16 lg:py-20"
      >
        <div className="container-shell relative z-10">
          <Reveal direction="up">
            <div className="mb-8 max-w-2xl">
              <p className="mono-eyebrow">GET INVOLVED</p>
              <h2
                id="conversion-banner-heading"
                className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl"
              >
                Two Ways to Build With IoT Network Hub Africa
              </h2>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              {/* Track 1: Community Makers */}
              <article className="editorial-card-lift flex flex-col justify-between p-6 sm:p-8">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#059669]">
                      TRACK 01 // COMMUNITY MAKERS
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#059669]">
                      <Users className="h-5 w-5" aria-hidden="true" />
                    </div>
                  </div>
                  <h3 className="mt-4 text-xl font-bold tracking-tight text-[#0F172A] sm:text-2xl">
                    For Students, Developers &amp; Hardware Builders
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
                    Join 20,000+ makers across Ghana and Africa. Access monthly
                    IoT Meetups, STEMAIDE labs, TinyML clinics, and peer
                    engineering channels.
                  </p>
                </div>
                <div className="mt-7 border-t border-[#E2E8F0] pt-5">
                  <Link to="/join" className="btn-primary group">
                    Join the Community
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </article>

              {/* Track 2: Institutional Partners */}
              <article className="editorial-card-lift flex flex-col justify-between p-6 sm:p-8">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0369A1]">
                      TRACK 02 // INSTITUTIONAL PARTNERS
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#0284C7]">
                      <Building2 className="h-5 w-5" aria-hidden="true" />
                    </div>
                  </div>
                  <h3 className="mt-4 text-xl font-bold tracking-tight text-[#0F172A] sm:text-2xl">
                    For Schools, Corporates &amp; Public Sector Allies
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
                    Sponsor a hackathon, equip public JHS/SHS classrooms with
                    STEMAIDE hardware kits, or deploy your engineers as technical
                    mentors.
                  </p>
                </div>
                <div className="mt-7 border-t border-[#E2E8F0] pt-5">
                  <Link to="/partners" className="btn-secondary group">
                    Explore Partnership Frameworks
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </article>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
