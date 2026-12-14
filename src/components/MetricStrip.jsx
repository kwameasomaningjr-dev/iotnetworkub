import { IMPACT_METRICS } from '../data/siteData';
import AnimatedCounter from './AnimatedCounter';
import Reveal from './Reveal';

export default function MetricStrip({ compact = false }) {
  const accentColor = {
    emerald: {
      text: 'text-[#059669]',
      dot: 'bg-[#059669]',
      ring: 'hover:border-emerald-300',
    },
    amber: {
      text: 'text-[#D97706]',
      dot: 'bg-[#D97706]',
      ring: 'hover:border-amber-300',
    },
    brand: {
      text: 'text-[#0284C7]',
      dot: 'bg-[#0284C7]',
      ring: 'hover:border-sky-300',
    },
  };

  return (
    <section
      aria-label="Community impact metrics"
      className={compact ? '' : 'border-y border-slate-200 bg-white'}
    >
      <div className={compact ? '' : 'container-shell py-8 lg:py-10'}>
        <dl className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4 lg:gap-8">
          {IMPACT_METRICS.map((metric, idx) => {
            const tone = accentColor[metric.accent] ?? accentColor.brand;
            return (
              <Reveal key={metric.label} delay={idx * 75} direction="up">
                <div
                  className={`group h-full rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:shadow-md ${tone.ring}`}
                >
                  <dt className="flex items-center justify-between gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    <span>{metric.label}</span>
                    <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                      <span
                        className={`animate-led-ping absolute inline-flex h-full w-full rounded-full ${tone.dot}`}
                      />
                      <span
                        className={`relative inline-flex h-2 w-2 rounded-full ${tone.dot}`}
                      />
                    </span>
                  </dt>
                  <dd
                    className={`mt-2.5 font-mono text-3xl font-bold tracking-tight sm:text-4xl ${tone.text}`}
                  >
                    <AnimatedCounter value={metric.value} duration={1100 + idx * 140} />
                  </dd>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {metric.detail}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
