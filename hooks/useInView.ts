'use client';

import { useRef, useState, useEffect, RefObject } from 'react';

export function useInView(options?: { rootMargin?: string; threshold?: number }) {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      {
        rootMargin: options?.rootMargin ?? '-60px',
        threshold: options?.threshold ?? 0,
      }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref: ref as RefObject<HTMLElement>, inView };
}
