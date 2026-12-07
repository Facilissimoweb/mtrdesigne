'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

type RevealWindow = Window & { __revealFallbackTimer?: number };

const staggerStep = 70;
const staggerMax = 280;

function animationsAllowed(): boolean {
  return (
    'IntersectionObserver' in window
    && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

function applyStagger(element: HTMLElement) {
  const parent = element.parentElement;
  if (!parent) return;

  const siblings = Array.from(parent.children).filter((sibling) => sibling.hasAttribute('data-reveal'));
  const index = siblings.indexOf(element);
  if (index > 0) {
    element.style.setProperty('--reveal-delay', `${Math.min(index * staggerStep, staggerMax)}ms`);
  }
}

export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const revealWindow = window as RevealWindow;

    // Lo script inline in layout.tsx nasconde i blocchi prima del primo paint;
    // da qui in poi la logica è nostra, quindi il timer di sicurezza non serve più.
    if (revealWindow.__revealFallbackTimer) {
      window.clearTimeout(revealWindow.__revealFallbackTimer);
      revealWindow.__revealFallbackTimer = undefined;
    }

    if (!animationsAllowed()) {
      root.classList.remove('reveal-active');
      return;
    }

    root.classList.add('reveal-active');

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('reveal--visible');
          currentObserver.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.1 },
    );

    const observed = new WeakSet<Element>();

    function register(element: HTMLElement) {
      if (observed.has(element) || element.closest('.pillar-modal-backdrop')) return;
      observed.add(element);
      applyStagger(element);
      observer.observe(element);
    }

    function registerTree(scope: ParentNode) {
      scope.querySelectorAll<HTMLElement>('[data-reveal]').forEach(register);
    }

    registerTree(document);

    // Le schede del portfolio filtrate e i contenuti montati dopo il primo render
    // devono comparire con lo stesso effetto, non restare nascosti.
    const mutations = new MutationObserver((records) => {
      records.forEach((record) => {
        record.addedNodes.forEach((node) => {
          if (!(node instanceof HTMLElement)) return;
          if (node.matches('[data-reveal]')) {
            register(node);
            return;
          }
          registerTree(node);
        });
      });
    });

    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutations.disconnect();
    };
  }, [pathname]);

  return null;
}
