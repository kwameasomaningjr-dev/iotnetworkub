import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import OptimizedImage from './OptimizedImage';
import { HERO_ASSETS } from '../data/assets';

const SLIDES = [
  {
    id: 'robotics-lab',
    asset: HERO_ASSETS.home,
    tag: 'LIVE LABS · ACCRA, GH',
    telemetry: 'STEMAIDE // ROBOTICS',
    caption: 'Young Ghanaian students programming a smart robotics rover during a hands-on IoT lab.',
  },
  {
    id: 'iot-meetup',
    asset: HERO_ASSETS.events,
    tag: 'MONTHLY IOT MEETUP',
    telemetry: '50,000+ HUB REACH',
    caption: 'Engineers, students, and makers convening in Accra for live hardware sprints and demos.',
  },
  {
    id: 'aiti-kace',
    asset: HERO_ASSETS.initiatives,
    tag: 'GI-KACE HARDWARE LAB',
    telemetry: '274 SCHOOLS & CENTRES',
    caption: 'Hands-on robotics assembly and microcontroller programming with partner school cohorts.',
  },
  {
    id: 'community-future',
    asset: HERO_ASSETS.about,
    tag: '20+ COUNTRIES · 16 CHAPTERS',
    telemetry: '175,000+ COMBINED IMPACT',
    caption: 'The Community of the Future — moving African youth from technology consumers to creators.',
  },
  {
    id: 'arduino-bench',
    asset: HERO_ASSETS.hardware,
    tag: 'EDGE & EMBEDDED PROTOTYPING',
    telemetry: '6,000+ STEMAIDE KITS',
    caption: 'Breadboard wiring, sensor integration, and embedded firmware prototyping on the bench.',
  },
];

const INTERVAL_MS = 3200;

export default function HeroSlideshow() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const touchStartX = useRef(null);

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SLIDES.length);
    }, INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % SLIDES.length);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 40) {
      if (delta < 0) goNext();
      else goPrev();
    }
  };

  const current = SLIDES[activeIndex];

  return (
    <figure
      className="group overflow-hidden rounded-xl border border-[#E2E8F0] bg-white shadow-sm transition-shadow duration-300 hover:shadow-md"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => {
        if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          setIsPaused(false);
        }
      }}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(e) => {
        if (
          !e.currentTarget.contains(e.relatedTarget) &&
          !window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ) {
          setIsPaused(false);
        }
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      aria-roledescription="carousel"
      aria-label="IoT Network Hub Africa highlights carousel"
    >
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100">
        {/* Horizontal Sliding Carousel Track */}
        <div
          className="flex h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
          style={{ transform: `translate3d(-${activeIndex * 100}%, 0, 0)` }}
        >
          {SLIDES.map((slide, idx) => (
            <div
              key={slide.id}
              aria-hidden={idx !== activeIndex}
              className="h-full w-full shrink-0"
            >
              <OptimizedImage
                asset={slide.asset}
                priority={idx === 0}
                className="h-full w-full object-cover"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            </div>
          ))}
        </div>

        {/* Slide counter pill top-right */}
        <div className="pointer-events-none absolute right-3 top-3 z-20 rounded-md border border-white/60 bg-slate-900/70 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-white backdrop-blur-sm">
          {String(activeIndex + 1).padStart(2, '0')} / {String(SLIDES.length).padStart(2, '0')}
        </div>

        {/* Floating live telemetry badge */}
        <div className="animate-float-subtle pointer-events-none absolute bottom-3 left-3 z-20 inline-flex items-center gap-2 rounded-lg border border-white/70 bg-white/95 px-3 py-1.5 shadow-md backdrop-blur-sm">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="animate-led-ping absolute inline-flex h-full w-full rounded-full bg-[#059669]" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#059669]" />
          </span>
          <span className="font-mono text-[11px] font-semibold tracking-wider text-[#0F172A]">
            {current.tag}
          </span>
        </div>

        {/* Prev / Next / Pause controls */}
        <div className="absolute bottom-3 right-3 z-20 flex items-center gap-1.5">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous slide"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/70 bg-white/90 text-[#0F172A] shadow-sm backdrop-blur-sm transition-colors hover:bg-white hover:text-[#0284C7]"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setIsPaused((p) => !p)}
            aria-label={isPaused ? 'Resume carousel' : 'Pause carousel'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/70 bg-white/90 text-[#0F172A] shadow-sm backdrop-blur-sm transition-colors hover:bg-white hover:text-[#0284C7]"
          >
            {isPaused ? (
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next slide"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/70 bg-white/90 text-[#0F172A] shadow-sm backdrop-blur-sm transition-colors hover:bg-white hover:text-[#0284C7]"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Caption & slide indicators */}
      <figcaption className="border-t border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-semibold text-[#0369A1]">
            {current.telemetry}
          </span>
          <div className="flex items-center gap-1.5" role="tablist" aria-label="Choose hero slide">
            {SLIDES.map((slide, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`Slide ${idx + 1} of ${SLIDES.length}: ${slide.tag}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    isSelected
                      ? 'w-6 bg-[#0284C7]'
                      : 'w-2 bg-slate-300 hover:bg-slate-400'
                  }`}
                />
              );
            })}
          </div>
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-[#475569]" aria-live="polite">
          {current.caption}
        </p>
      </figcaption>
    </figure>
  );
}
