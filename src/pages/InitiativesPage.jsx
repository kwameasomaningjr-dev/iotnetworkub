import { Link } from 'react-router-dom';
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Layers,
} from 'lucide-react';
import SEOHead from '../components/SEOHead';
import PageHero from '../components/PageHero';
import MetricStrip from '../components/MetricStrip';
import OptimizedImage from '../components/OptimizedImage';
import Reveal from '../components/Reveal';
import { HERO_ASSETS } from '../data/assets';
import { INITIATIVES } from '../data/siteData';

export default function InitiativesPage() {
  return (
    <div className="bg-[#F8FAFC] text-[#0F172A]">
      <SEOHead
        title="Initiatives"
        description="Explore IoT Network Hub Africa's flagship hands-on programs: STEMAIDE hardware labs, Monthly IoT Meetups, IoT 4 Her, and Experience AI."
        path="/initiatives"
        ogImage="/assets/hero/hero-initiatives.webp"
      />

      <PageHero
        eyebrow="FLAGSHIP INITIATIVES"
        title="Hands-On Programs Turning Curiosity Into Hardware Capability"
        description="From localized classroom microcontroller kits to monthly Accra prototyping sprints, all-female hardware bootcamps, and practical TinyML workshops, every initiative is built to move African learners from theory to working systems."
        image={HERO_ASSETS.initiatives}
      >
        <nav
          aria-label="Jump to flagship initiative"
          className="flex flex-wrap gap-2.5"
        >
          {INITIATIVES.map((initiative, index) => (
            <a
              key={initiative.id}
              href={`#${initiative.id}`}
              className="group inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-white px-3.5 py-1.5 text-xs font-medium text-[#0F172A] shadow-sm transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-[#0284C7] hover:bg-sky-50/70 hover:text-[#0369A1] hover:shadow"
            >
              <span className="font-mono text-[11px] font-semibold text-[#0284C7]">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span>{initiative.title}</span>
              <ArrowDownRight
                className="h-3.5 w-3.5 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-[#0284C7]"
                aria-hidden="true"
              />
            </a>
          ))}
        </nav>
      </PageHero>

      <MetricStrip />

      {/* Alternating Editorial Deep-Dive Sections */}
      <div aria-label="Flagship program deep dives">
        {INITIATIVES.map((initiative, index) => {
          const isEven = index % 2 === 0;
          const programCode = String(index + 1).padStart(2, '0');

          return (
            <section
              key={initiative.id}
              id={initiative.id}
              aria-labelledby={`${initiative.id}-heading`}
              className={`scroll-mt-24 border-b border-[#E2E8F0] py-16 lg:py-24 ${
                isEven ? 'bg-[#F8FAFC]' : 'bg-white'
              }`}
            >
              <div className="container-shell">
                <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
                  {/* Editorial Copy Column */}
                  <Reveal
                    direction="up"
                    delay={0}
                    className={`lg:col-span-6 ${
                      isEven ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <article>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="inline-flex items-center gap-1.5 rounded-md border border-sky-200 bg-sky-50 px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0369A1]">
                          <span>{programCode}</span>
                          <span aria-hidden="true">/</span>
                          <span>{initiative.badge}</span>
                        </span>
                      </div>

                      <h2
                        id={`${initiative.id}-heading`}
                        className="mt-4 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl"
                      >
                        {initiative.title}
                      </h2>

                      <p className="mt-2 text-lg font-medium text-[#475569]">
                        {initiative.subtitle}
                      </p>

                      <p className="mt-4 text-base leading-relaxed text-[#475569]">
                        {initiative.summary}
                      </p>

                      {/* Geist Mono Stat Strip */}
                      <dl className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
                        {initiative.stats.map((stat) => (
                          <div
                            key={stat.label}
                            className={`rounded-xl border border-[#E2E8F0] p-4 transition-all duration-200 hover:border-sky-300 hover:shadow-sm ${
                              isEven ? 'bg-white' : 'bg-[#F8FAFC]'
                            }`}
                          >
                            <dt className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#475569]">
                              {stat.label}
                            </dt>
                            <dd className="mt-1.5 font-mono text-base font-bold text-[#0F172A]">
                              {stat.value}
                            </dd>
                          </div>
                        ))}
                      </dl>

                      {/* Bullet Highlights */}
                      <div className="mt-8">
                        <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#475569]">
                          Program Highlights
                        </h3>
                        <ul className="mt-3 space-y-3">
                          {initiative.highlights.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-3 text-sm leading-relaxed text-[#475569]"
                            >
                              <CheckCircle2
                                className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Program CTA */}
                      <div className="mt-8 flex flex-wrap items-center gap-3">
                        {initiative.externalUrl ? (
                          <a
                            href={initiative.externalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-primary group"
                          >
                            <span>{initiative.ctaLabel}</span>
                            <ArrowUpRight
                              className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                              aria-hidden="true"
                            />
                          </a>
                        ) : (
                          <Link
                            to={initiative.internalUrl || '/join'}
                            className="btn-primary group"
                          >
                            <span>{initiative.ctaLabel}</span>
                            <ArrowRight
                              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                              aria-hidden="true"
                            />
                          </Link>
                        )}

                        <Link
                          to="/contact"
                          className="btn-secondary"
                        >
                          Partner on {initiative.title}
                        </Link>
                      </div>
                    </article>
                  </Reveal>

                  {/* Primary & Secondary Image Cards Column */}
                  <Reveal
                    direction="up"
                    delay={120}
                    className={`lg:col-span-6 ${
                      isEven ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <aside
                      aria-label={`${initiative.title} field photography`}
                      className="space-y-5"
                    >
                      {/* Primary Image Card */}
                      <figure className="group editorial-card-lift overflow-hidden">
                        <div className="aspect-[3/2] w-full overflow-hidden bg-slate-100">
                          <OptimizedImage
                            asset={initiative.image}
                            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                          />
                        </div>
                        <figcaption className="flex items-center justify-between gap-4 border-t border-[#E2E8F0] bg-white px-4 py-3">
                          <span className="truncate text-xs text-[#475569]">
                            {initiative.image.alt}
                          </span>
                          <span className="shrink-0 font-mono text-[11px] font-semibold uppercase text-slate-400">
                            FIG {programCode}.A
                          </span>
                        </figcaption>
                      </figure>

                      {/* Secondary Image Card */}
                      {initiative.secondaryImage && (
                        <figure className="group editorial-card-lift overflow-hidden">
                          <div className="grid sm:grid-cols-12">
                            <div className="aspect-[16/10] overflow-hidden bg-[#F8FAFC] sm:col-span-7 sm:aspect-auto">
                              <OptimizedImage
                                asset={initiative.secondaryImage}
                                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                              />
                            </div>
                            <figcaption className="flex flex-col justify-between border-t border-[#E2E8F0] bg-white p-4 sm:col-span-5 sm:border-l sm:border-t-0">
                              <div>
                                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#059669]">
                                  <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                                  FIELD SNAPSHOT
                                </span>
                                <p className="mt-2 text-xs leading-relaxed text-[#475569]">
                                  {initiative.secondaryImage.alt}
                                </p>
                              </div>
                              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 font-mono text-[11px] text-slate-500">
                                <span>FIG {programCode}.B</span>
                                <span>{initiative.id.toUpperCase()}</span>
                              </div>
                            </figcaption>
                          </div>
                        </figure>
                      )}
                    </aside>
                  </Reveal>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Bottom CTA for Schools & Sponsors */}
      <section
        aria-labelledby="deploy-program-heading"
        className="bg-[#F8FAFC] py-16 lg:py-20"
      >
        <div className="container-shell">
          <Reveal direction="up">
            <div className="editorial-card relative overflow-hidden bg-white p-8 sm:p-10 lg:p-12">
              <div
                aria-hidden="true"
                className="bg-blueprint-grid pointer-events-none absolute inset-0 opacity-45"
              />
              <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <p className="mono-eyebrow flex items-center gap-2">
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>SCHOOLS, EDUCATORS &amp; SPONSORS</span>
                  </p>
                  <h2
                    id="deploy-program-heading"
                    className="mt-3 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl"
                  >
                    Ready to Deploy a Hardware Lab or Sponsor a Cohort?
                  </h2>
                  <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#475569]">
                    Whether you are a school administrator launching a STEMAIDE micro-lab,
                    an educator seeking hands-on IoT certification, or an organization
                    sponsoring an IoT 4 Her or Experience AI cohort, our team provides
                    turnkey kits, facilitators, and measurable impact reporting.
                  </p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-stretch">
                  <Link
                    to="/contact?category=STEMAIDE%20Program"
                    className="btn-primary group justify-center"
                  >
                    <span>Deploy a Program</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                  <Link to="/join" className="btn-secondary justify-center">
                    <span>Explore Participation Tracks</span>
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
