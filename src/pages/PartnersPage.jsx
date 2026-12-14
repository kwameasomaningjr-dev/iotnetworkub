import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Cpu,
  Globe2,
  GraduationCap,
  Handshake,
  Layers,
  Mail,
} from 'lucide-react';
import SEOHead from '../components/SEOHead';
import PageHero from '../components/PageHero';
import OptimizedImage from '../components/OptimizedImage';
import MetricStrip from '../components/MetricStrip';
import Reveal from '../components/Reveal';
import { HERO_ASSETS } from '../data/assets';
import {
  COLLABORATION_FRAMEWORKS,
  PARTNER_CATEGORIES,
  SITE_INFO,
} from '../data/siteData';

const CATEGORY_META = {
  technology: {
    code: '01 / TECH & RESEARCH',
    icon: Cpu,
    badgeClass: 'border-sky-200 bg-sky-50 text-[#0369A1]',
  },
  government: {
    code: '02 / PUBLIC SECTOR',
    icon: Building2,
    badgeClass: 'border-sky-200 bg-sky-50 text-[#0369A1]',
  },
  academia: {
    code: '03 / ACADEMIA',
    icon: GraduationCap,
    badgeClass: 'border-emerald-200 bg-emerald-50 text-[#059669]',
  },
  foundations: {
    code: '04 / FOUNDATIONS',
    icon: Globe2,
    badgeClass: 'border-emerald-200 bg-emerald-50 text-[#059669]',
  },
  industry: {
    code: '05 / ECOSYSTEM',
    icon: Layers,
    badgeClass: 'border-amber-200 bg-amber-50 text-[#D97706]',
  },
};

export default function PartnersPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const totalPartners = PARTNER_CATEGORIES.reduce(
    (sum, category) => sum + category.partners.length,
    0,
  );

  const visibleCategories =
    selectedCategory === 'all'
      ? PARTNER_CATEGORIES
      : PARTNER_CATEGORIES.filter((category) => category.id === selectedCategory);

  return (
    <div className="bg-canvas">
      <SEOHead
        title="Partners"
        description="Explore IoT Network Hub Africa's institutional alliances across government, academia, and industry, including GES, CSIR, AITI-KACE, Academic City, NVIDIA, Arduino, AIAG, IIPGH, and OpenLabs NIIT."
        path="/partners"
        ogImage="/assets/hero/hero-initiatives.webp"
      />

      <PageHero
        eyebrow="INSTITUTIONAL ALLIANCES"
        title="Building Africa’s Emerging Tech Ecosystem Together"
        description="We partner with national institutions, universities, and global technology leaders—including GES, CSIR, AITI-KACE, Academic City, NVIDIA, Arduino, AIAG, IIPGH, and OpenLabs NIIT—to scale practical hardware labs, AI literacy, and youth engineering talent."
        image={HERO_ASSETS.initiatives}
      >
        <Link to="/contact?category=Partnership" className="btn-primary group">
          Partner With Us
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
        <a href="#frameworks" className="btn-secondary">
          Engagement Frameworks
        </a>
      </PageHero>

      <MetricStrip />

      {/* Categorized Partner Directory */}
      <section
        aria-labelledby="partner-directory-heading"
        className="py-14 lg:py-20"
      >
        <div className="container-shell">
          <div className="flex flex-col gap-6 border-b border-slate-200 pb-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="mono-eyebrow">VERIFIED ECOSYSTEM DIRECTORY</p>
              <h2
                id="partner-directory-heading"
                className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl"
              >
                {totalPartners} Institutional & Ecosystem Partners
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#475569]">
                Every collaboration is grounded in measurable delivery—from public school STEMAIDE deployments and university hackathons to edge AI and embedded systems mentorship.
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter partner categories"
              className="flex flex-wrap gap-2"
            >
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                aria-pressed={selectedCategory === 'all'}
                className={`cursor-pointer rounded-lg border px-3.5 py-2 font-mono text-xs font-semibold transition-all duration-200 ${
                  selectedCategory === 'all'
                    ? 'border-[#0284C7] bg-[#0284C7] text-white shadow-sm'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-sky-300 hover:bg-sky-50/50 hover:text-[#0369A1]'
                }`}
              >
                ALL ({totalPartners})
              </button>
              {PARTNER_CATEGORIES.map((category) => {
                const isActive = selectedCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => setSelectedCategory(category.id)}
                    aria-pressed={isActive}
                    className={`cursor-pointer rounded-lg border px-3.5 py-2 font-mono text-xs font-semibold transition-all duration-200 ${
                      isActive
                        ? 'border-[#0284C7] bg-[#0284C7] text-white shadow-sm'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-sky-300 hover:bg-sky-50/50 hover:text-[#0369A1]'
                    }`}
                  >
                    {category.title.split(' ')[0].toUpperCase()} ({category.partners.length})
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 space-y-14">
            {visibleCategories.map((category) => {
              const meta = CATEGORY_META[category.id] || {
                code: 'PARTNERS',
                icon: Handshake,
                badgeClass: 'border-slate-200 bg-slate-50 text-slate-700',
              };
              const Icon = meta.icon;

              return (
                <section
                  key={category.id}
                  id={`category-${category.id}`}
                  aria-labelledby={`heading-${category.id}`}
                >
                  <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                    <div className="max-w-2xl">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider ${meta.badgeClass}`}
                        >
                          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                          {meta.code}
                        </span>
                        <span className="font-mono text-xs text-slate-500">
                          {String(category.partners.length).padStart(2, '0')} ORGANIZATIONS
                        </span>
                      </div>
                      <h3
                        id={`heading-${category.id}`}
                        className="mt-3 text-xl font-bold tracking-tight text-[#0F172A] sm:text-2xl"
                      >
                        {category.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#475569] sm:text-base">
                        {category.description}
                      </p>
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {category.partners.map((partner, idx) => (
                      <Reveal
                        key={partner.name}
                        delay={(idx % 4) * 55}
                        direction="up"
                        className="h-full"
                      >
                        <article className="editorial-card-lift group flex h-full flex-col justify-between p-5">
                          <div>
                            <div className="flex h-24 items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-white p-4 transition-colors duration-300 group-hover:border-sky-200">
                              {partner.logo ? (
                                <OptimizedImage
                                  asset={partner.logo}
                                  className="max-h-14 w-auto max-w-full object-contain opacity-90 saturate-[0.85] transition-all duration-300 ease-out group-hover:scale-105 group-hover:opacity-100 group-hover:saturate-100"
                                />
                              ) : (
                                <div className="flex flex-col items-center justify-center text-center">
                                  <span className="rounded border border-sky-200 bg-sky-50 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#0369A1]">
                                    {partner.badge || 'PARTNER'}
                                  </span>
                                  <span className="mt-1.5 text-sm font-bold tracking-tight text-[#0F172A] transition-colors group-hover:text-[#0369A1]">
                                    {partner.name}
                                  </span>
                                </div>
                              )}
                            </div>
                            <h4 className="mt-4 text-base font-semibold tracking-tight text-[#0F172A] transition-colors duration-200 group-hover:text-[#0369A1]">
                              {partner.name}
                            </h4>
                            <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                              {partner.role}
                            </p>
                          </div>
                          <div className="mt-4 border-t border-slate-100 pt-3">
                            <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-slate-500">
                              {category.title}
                            </span>
                          </div>
                        </article>
                      </Reveal>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      </section>

      {/* Three Engagement Frameworks */}
      <section
        id="frameworks"
        aria-labelledby="frameworks-heading"
        className="border-t border-slate-200 bg-white py-14 lg:py-20"
      >
        <div className="container-shell">
          <div className="max-w-2xl">
            <p className="mono-eyebrow">ENGAGEMENT FRAMEWORKS</p>
            <h2
              id="frameworks-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl"
            >
              Three Structured Ways to Partner With Us
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#475569]">
              Whether you are underwriting a regional hardware hackathon, equipping public schools with STEMAIDE labs, or deploying your engineers as technical mentors, we provide clear deliverables and transparent reporting.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {COLLABORATION_FRAMEWORKS.map((framework, idx) => (
              <Reveal
                key={framework.code}
                delay={idx * 90}
                direction="up"
                className="h-full"
              >
                <article className="editorial-card-lift group relative flex h-full flex-col justify-between overflow-hidden bg-[#F8FAFC] p-6">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-[#0284C7] transition-transform duration-300 ease-out group-hover:scale-x-100"
                  />
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex rounded-md border border-sky-200 bg-sky-50 px-2.5 py-1 font-mono text-xs font-semibold tracking-wider text-[#0369A1]">
                        {framework.code}
                      </span>
                      <Handshake
                        className="h-5 w-5 text-slate-400 transition-colors duration-200 group-hover:text-[#0284C7]"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-4 text-xl font-bold tracking-tight text-[#0F172A]">
                      {framework.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                      {framework.summary}
                    </p>

                    <div className="mt-6 border-t border-slate-200 pt-5">
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        Key Deliverables
                      </p>
                      <ul className="mt-3 space-y-2.5">
                        {framework.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-slate-700"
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
                  </div>

                  <div className="mt-8 pt-2">
                    <Link
                      to="/contact?category=Partnership"
                      className="btn-primary group/cta w-full"
                    >
                      Initiate {framework.title}
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover/cta:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Institutional Dispatch Banner */}
      <section
        aria-labelledby="partner-cta-heading"
        className="border-t border-slate-200 bg-canvas py-14 lg:py-16"
      >
        <div className="container-shell">
          <Reveal direction="up">
            <aside className="editorial-card relative overflow-hidden p-8 lg:p-10">
              <div
                aria-hidden="true"
                className="bg-blueprint-grid pointer-events-none absolute inset-0 opacity-45"
              />
              <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-2xl">
                  <p className="mono-eyebrow">STRATEGIC PARTNERSHIPS DESK</p>
                  <h2
                    id="partner-cta-heading"
                    className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A]"
                  >
                    Ready to co-design a high-impact STEM or hardware initiative?
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#475569] sm:text-base">
                    Connect directly with our Accra Secretariat to request a partnership prospectus, co-sponsor Ghana Digital Innovation Week demos, or adopt a public school lab.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    to="/contact?category=Partnership"
                    className="btn-primary group"
                  >
                    Open Partnership Form
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                  <a
                    href={`mailto:${SITE_INFO.partnershipsEmail}`}
                    className="btn-secondary"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    {SITE_INFO.partnershipsEmail}
                  </a>
                </div>
              </div>
            </aside>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
