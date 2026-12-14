import { useEffect, useRef, useState } from 'react';

const DIRECTION_CLASSES = {
  up: {
    hidden: 'opacity-0 translate-y-6',
    visible: 'opacity-100 translate-y-0',
  },
  down: {
    hidden: 'opacity-0 -translate-y-5',
    visible: 'opacity-100 translate-y-0',
  },
  left: {
    hidden: 'opacity-0 translate-x-6',
    visible: 'opacity-100 translate-x-0',
  },
  right: {
    hidden: 'opacity-0 -translate-x-6',
    visible: 'opacity-100 translate-x-0',
  },
  scale: {
    hidden: 'opacity-0 scale-[0.96]',
    visible: 'opacity-100 scale-100',
  },
  none: {
    hidden: 'opacity-0',
    visible: 'opacity-100',
  },
};

/**
 * Lightweight IntersectionObserver scroll-reveal primitive.
 * Respects prefers-reduced-motion and triggers once to avoid jank or CLS.
 */
export default function Reveal({
  children,
  className = '',
  direction = 'up',
  delay = 0,
  as: Component = 'div',
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (visible) return;
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [visible]);

  const variant = DIRECTION_CLASSES[direction] ?? DIRECTION_CLASSES.up;

  return (
    <Component
      ref={ref}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[opacity,transform] ${
        visible ? variant.visible : variant.hidden
      } ${className}`}
    >
      {children}
    </Component>
  );
}
