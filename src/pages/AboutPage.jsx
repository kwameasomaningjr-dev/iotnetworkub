import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Compass,
  Shirt,
  Target,
} from 'lucide-react';
import SEOHead from '../components/SEOHead';
import PageHero from '../components/PageHero';
import OptimizedImage from '../components/OptimizedImage';
import Reveal from '../components/Reveal';
import {
  CORE_COMMUNITY_LEADS,
  EXECUTIVE_TEAM,
  FOUNDING_TEAM,
  RECOGNITION_AWARDS,
} from '../data/siteData';
import { HERO_ASSETS, MERCH_ASSETS } from '../data/assets';

const ORIGIN_TIMELINE = [
  {
    year: '2018',
    code: 'PHASE 01 // FOUNDING',
    title: 'Grassroots Maker Workshops in Accra',
    description:
      'Founded in Accra by Joshua Opoku Agyemang and Prince Boateng Asare to bridge the gap between theoretical engineering curricula and hands-on microcontroller prototyping.',
  },
  {
    year: '2021',
    code: 'PHASE 02 // HARDWARE SCALE',
    title: 'STEMAIDE Kits & School Micro-Labs',
    description:
      'Launched STEMAIDE to manufacture and localize Arduino and sensor kits for Ghanaian classrooms—reaching 25,000+ students, 5,000+ deployed kits, and 320+ certified educators.',
  },
  {
    year: '2024–PRESENT',
    code: 'PHASE 03 // CONTINENTAL FOOTPRINT',
    title: 'Ghana Digital Innovation Week & 20,000+ Community',
    description:
      'Expanded into a pan-African ecosystem spanning 20,000+ makers, national showcases at GDIW, IoT 4 Her cohorts, and applied TinyML workshops with public and global industry partners.',
  },
];

const MERCH_LABELS = {
  'tee-white': 'Circuit-Trace Tee (White)',
  'cap-black-mono': 'Embroidered Hub Cap (Black)',
  'cap-black-africa': 'Africa Emblem Cap (Black)',
  'tee-royal': 'Developer Tee (Royal Blue)',
  'cap-white-africa': 'Africa Emblem Cap (White)',
};

export default function AboutPage() {
  return (
    <>
      <SEOHead
        title="About"
        description="Learn how IoT Network Hub Africa grew from grassroots maker workshops in Accra (est. 2018) into a 20,000+ pan-African hardware, AI, and robotics community."
        path="/about"
        ogImage="/assets/hero/hero-about.webp"
      />

      <PageHero
        eyebrow="ABOUT IOT NETWORK HUB AFRICA"
        title="From Grassroots Maker Workshops to a Pan-African Hardware Network"
        description="Founded in Accra in 2018, IoT Network Hub Africa is an impact-driven technology community equipping young Africans with practical engineering skills across IoT, AI, Robotics, 5G, Blockchain, and VR/AR."
        image={HERO_ASSETS.about}
      >
        <Link to="/join" className="btn-primary group">
          Join the Community
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
        <Link to="/initiatives" className="btn-secondary group">
          Explore Initiatives
          <ArrowRight
            className="h-4 w-4 text-[#475569] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#0284C7]"
            aria-hidden="true"
          />
        </Link>
      </PageHero>

      {/* Mission & Vision Two-Column Editorial Cards */}
      <section
        aria-labelledby="mission-vision-heading"
        className="bg-[#F8FAFC] py-16 lg:py-20"
      >
        <div className="container-shell">
          <div className="max-w-2xl">
            <p className="mono-eyebrow">PURPOSE &amp; DIRECTION</p>
            <h2
              id="mission-vision-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl"
            >
              Mission &amp; Vision
            </h2>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <Reveal direction="up" delay={0} className="h-full">
              <article className="editorial-card-lift h-full p-6 sm:p-8">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0369A1]">
                    01 // MISSION
                  </span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#0284C7]">
                    <Target className="h-5 w-5" aria-hidden="true" />
                  </div>
                </div>
                <h3 className="mt-4 text-xl font-bold tracking-tight text-[#0F172A]">
                  Demystify Emerging Technologies Through Hands-On Making
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
                  To empower young Africans with accessible hardware kits,
                  practical mentorship, and collaborative labs that transform
                  classroom theory into deployed local solutions across
                  agriculture, healthcare, education, and smart infrastructure.
                </p>
              </article>
            </Reveal>

            <Reveal direction="up" delay={100} className="h-full">
              <article className="editorial-card-lift h-full p-6 sm:p-8">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#059669]">
                    02 // VISION
                  </span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#059669]">
                    <Compass className="h-5 w-5" aria-hidden="true" />
                  </div>
                </div>
                <h3 className="mt-4 text-xl font-bold tracking-tight text-[#0F172A]">
                  The Community of the Future Across Africa
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
                  A continent where African engineers, students, and educators
                  are not merely consumers of global technology, but active
                  inventors and exporters of connected hardware, embedded AI,
                  and resilient digital systems.
                </p>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Origin Story Timeline + Hardware Photo */}
      <section
        aria-labelledby="origin-story-heading"
        className="border-y border-[#E2E8F0] bg-white py-16 lg:py-20"
      >
        <div className="container-shell">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <p className="mono-eyebrow">ORIGIN STORY</p>
              <h2
                id="origin-story-heading"
                className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl"
              >
                Building Practical Hardware Ecosystems Since 2018
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#475569]">
                What started as weekend breadboard clinics in Accra has evolved
                into a multi-institutional network spanning schools, university
                campuses, and national innovation exhibitions.
              </p>

              <ol className="mt-8 space-y-5 border-l border-[#E2E8F0] pl-6">
                {ORIGIN_TIMELINE.map((milestone, idx) => {
                  const isLatest = idx === ORIGIN_TIMELINE.length - 1;
                  return (
                    <Reveal
                      key={milestone.year}
                      as="li"
                      direction="up"
                      delay={idx * 90}
                      className="relative"
                    >
                      {isLatest ? (
                        <span
                          className="absolute -left-[31px] top-5 flex h-3 w-3 items-center justify-center"
                          aria-hidden="true"
                        >
                          <span className="animate-led-ping absolute inline-flex h-full w-full rounded-full bg-[#059669]" />
                          <span className="relative inline-flex h-3 w-3 rounded-full border-2 border-white bg-[#059669]" />
                        </span>
                      ) : (
                        <span
                          className="absolute -left-[31px] top-5 h-3 w-3 rounded-full border-2 border-white bg-[#0284C7]"
                          aria-hidden="true"
                        />
                      )}

                      <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC]/70 p-4 transition-all duration-300 ease-out hover:border-sky-300 hover:bg-white hover:shadow-md hover:shadow-slate-900/[0.04]">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded border border-[#E2E8F0] bg-white px-2 py-0.5 font-mono text-xs font-bold text-[#0F172A]">
                            {milestone.year}
                          </span>
                          <span
                            className={`font-mono text-[11px] font-semibold uppercase tracking-wider ${
                              isLatest ? 'text-[#059669]' : 'text-[#0369A1]'
                            }`}
                          >
                            {milestone.code}
                          </span>
                        </div>
                        <h3 className="mt-2 text-lg font-bold tracking-tight text-[#0F172A]">
                          {milestone.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                          {milestone.description}
                        </p>
                      </div>
                    </Reveal>
                  );
                })}
              </ol>
            </div>

            <div className="lg:col-span-5">
              <Reveal direction="scale" delay={120}>
                <figure className="editorial-card-lift group overflow-hidden bg-[#F8FAFC]">
                  <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
                    <OptimizedImage
                      asset={HERO_ASSETS.hardware}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      sizes="(min-width: 1024px) 40vw, 100vw"
                    />
                  </div>
                  <figcaption className="border-t border-[#E2E8F0] bg-white p-4">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#059669]">
                      BENCH PROTOTYPING // ACCRA LABS
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                      Hands-on Arduino breadboard wiring and embedded firmware
                      testing form the core of every community meetup and school
                      deployment.
                    </p>
                  </figcaption>
                </figure>
              </Reveal>
            </div>
          </div>

          {/* Recognition & Awards (2018–2025) */}
          <div className="mt-14 border-t border-[#E2E8F0] pt-12">
            <div className="max-w-2xl">
              <p className="mono-eyebrow">RECOGNITION &amp; AWARDS</p>
              <h3 className="mt-2 text-xl font-bold tracking-tight text-[#0F172A] sm:text-2xl">
                Recognised Globally &amp; Nationally Since 2018
              </h3>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {RECOGNITION_AWARDS.map((award, idx) => (
                <Reveal key={award.title} delay={idx * 60} direction="up">
                  <article className="editorial-card-lift h-full p-5">
                    <span className="inline-block rounded border border-sky-200 bg-sky-50 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#0369A1]">
                      {award.year}
                    </span>
                    <h4 className="mt-3 text-sm font-bold leading-snug text-[#0F172A]">
                      {award.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                      {award.issuer}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Founding & Executive Team Grid */}
      <section
        aria-labelledby="leadership-heading"
        className="bg-[#F8FAFC] py-16 lg:py-20"
      >
        <div className="container-shell">
          <div className="max-w-2xl">
            <p className="mono-eyebrow">FOUNDING TEAM</p>
            <h2
              id="leadership-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl"
            >
              Founding &amp; Executive Leadership
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#475569]">
              Guiding IoT Network Hub Africa’s continental community strategy,
              STEMAIDE hardware programs, and institutional alliances.
            </p>
          </div>

          <div className="mt-10 grid max-w-4xl gap-6 md:grid-cols-2">
            {FOUNDING_TEAM.map((leader, idx) => (
              <Reveal
                key={leader.name}
                delay={idx * 100}
                direction="up"
                className="h-full"
              >
                <article className="editorial-card-lift group flex h-full flex-col overflow-hidden">
                  <div className="border-b border-[#E2E8F0] bg-slate-100 p-5 pb-0">
                    <div className="mx-auto aspect-square w-full max-w-[270px] overflow-hidden rounded-t-lg border border-b-0 border-[#E2E8F0] bg-white">
                      <OptimizedImage
                        asset={leader.portrait}
                        altOverride={`${leader.name}, ${leader.role} at IoT Network Hub Africa`}
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-xl font-bold tracking-tight text-[#0F172A]">
                      {leader.name}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-[#0284C7]">
                      {leader.role}
                    </p>
                    <p className="mt-1 font-mono text-[11px] font-medium text-[#475569]">
                      {leader.orgNote}
                    </p>

                    <p className="mt-4 flex-1 text-sm leading-relaxed text-[#475569]">
                      {leader.bio}
                    </p>

                    <ul
                      aria-label={`${leader.name} areas of expertise`}
                      className="mt-5 flex flex-wrap gap-1.5 border-t border-[#E2E8F0] pt-4"
                    >
                      {leader.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 font-mono text-[11px] font-medium text-[#475569]"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {EXECUTIVE_TEAM.length > 0 && (
            <div className="mt-14 border-t border-[#E2E8F0] pt-12">
              <div className="max-w-2xl">
                <p className="mono-eyebrow">EXECUTIVE TEAM</p>
                <h3 className="mt-2 text-xl font-bold tracking-tight text-[#0F172A] sm:text-2xl">
                  Executive Leadership
                </h3>
              </div>
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {EXECUTIVE_TEAM.map((exec, idx) => (
                  <Reveal key={exec.name} delay={idx * 80} direction="up" className="h-full">
                    <article className="editorial-card-lift flex h-full flex-col overflow-hidden">
                      {exec.portrait && (
                        <div className="aspect-square w-full overflow-hidden border-b border-[#E2E8F0] bg-slate-100">
                          <OptimizedImage
                            asset={exec.portrait}
                            altOverride={`${exec.name}, ${exec.role}`}
                            className="h-full w-full object-cover"
                          />
                        </div>
                      )}
                      <div className="p-5">
                        <h4 className="text-base font-bold text-[#0F172A]">{exec.name}</h4>
                        {exec.role && (
                          <p className="mt-1 text-sm font-semibold text-[#0284C7]">{exec.role}</p>
                        )}
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Core Team Grid (14 Verified Team Members) */}
      <section
        aria-labelledby="contributors-heading"
        className="border-y border-[#E2E8F0] bg-white py-16 lg:py-20"
      >
        <div className="container-shell">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="mono-eyebrow">CORE TEAM</p>
              <h2
                id="contributors-heading"
                className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl"
              >
                The People Behind IoT Network Hub Africa
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#475569]">
                The team powering our monthly meetups, campus chapters, and
                hands-on hardware clinics across Ghana.
              </p>
            </div>
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#475569]">
              {FOUNDING_TEAM.length + EXECUTIVE_TEAM.length + CORE_COMMUNITY_LEADS.length} Team Members
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-6">
            {CORE_COMMUNITY_LEADS.map((member, idx) => (
              <Reveal
                key={member.id}
                delay={(idx % 4) * 60}
                direction="up"
              >
                <article className="editorial-card-lift group overflow-hidden">
                  <div className="aspect-square w-full overflow-hidden border-b border-[#E2E8F0] bg-slate-100">
                    <OptimizedImage
                      asset={member.portrait}
                      altOverride={`${member.name}, IoT Network Hub Africa`}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="text-sm font-bold tracking-tight text-[#0F172A]">
                      {member.name}
                    </h3>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Community Merch & Identity Preview Strip */}
      <section
        aria-labelledby="merch-identity-heading"
        className="bg-[#F8FAFC] py-16 lg:py-20"
      >
        <div className="container-shell">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="mono-eyebrow">COMMUNITY IDENTITY</p>
              <h2
                id="merch-identity-heading"
                className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl"
              >
                Maker Gear &amp; Field Identity
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
                Worn by chapter leads, hackathon mentors, and STEMAIDE
                facilitators across Accra and partner campuses.
              </p>
            </div>
            <Link
              to="/contact?category=Community%20Merch"
              className="group inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#0284C7] transition-colors hover:text-[#0369A1]"
            >
              <Shirt className="h-4 w-4" aria-hidden="true" />
              Inquire About Community Gear
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {MERCH_ASSETS.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 70} direction="up">
                <figure className="editorial-card-lift group overflow-hidden">
                  <div className="aspect-[3/2] w-full overflow-hidden border-b border-[#E2E8F0] bg-slate-100">
                    <OptimizedImage
                      asset={item}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw"
                    />
                  </div>
                  <figcaption className="p-3">
                    <p className="font-mono text-[11px] font-medium text-[#475569]">
                      {MERCH_LABELS[item.id] ?? item.alt}
                    </p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
