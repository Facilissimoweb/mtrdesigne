'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

export default function PageReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
      || !('IntersectionObserver' in window)
    ) {
      return;
    }

    const sections = document.querySelectorAll<HTMLElement>('main.site-main > section');
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('page-reveal--visible');
          currentObserver.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -40px 0px', threshold: 0.08 },
    );

    sections.forEach((section) => {
      section.classList.add('page-reveal');
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
