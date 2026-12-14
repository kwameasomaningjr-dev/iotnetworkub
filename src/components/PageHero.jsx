import OptimizedImage from './OptimizedImage';
import CircuitBackdrop from './CircuitBackdrop';

export default function PageHero({
  eyebrow,
  title,
  description,
  image,
  children,
}) {
  return (
    <section className="relative overflow-hidden border-b border-slate-200 bg-white">
      <div
        aria-hidden="true"
        className="bg-blueprint-grid pointer-events-none absolute inset-0 opacity-45"
      />
      <CircuitBackdrop className="absolute right-0 top-0 h-full w-full max-w-3xl opacity-55" />

      <div className="container-shell relative py-12 lg:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className={image ? 'lg:col-span-7' : 'max-w-3xl lg:col-span-10'}>
            {eyebrow && (
              <p className="mono-eyebrow rounded-full border border-sky-200/80 bg-sky-50/80 px-3 py-1">
                <span className="h-1.5 w-1.5 rounded-full bg-[#0284C7]" aria-hidden="true" />
                {eyebrow}
              </p>
            )}
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl lg:leading-[1.08]">
              {title}
            </h1>
            {description && (
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                {description}
              </p>
            )}
            {children && <div className="mt-6 flex flex-wrap gap-3">{children}</div>}
          </div>

          {image && (
            <div className="lg:col-span-5">
              <div className="group overflow-hidden rounded-xl border border-slate-200 bg-slate-100 shadow-md transition-all duration-300 hover:border-sky-300 hover:shadow-lg">
                <div className="aspect-[16/9] w-full overflow-hidden">
                  <OptimizedImage
                    asset={image}
                    priority
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
