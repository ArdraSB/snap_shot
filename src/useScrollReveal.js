import { useEffect, useRef } from 'react';

export default function useScrollReveal() {
  const pageRef = useRef(null);

  useEffect(() => {
    const page = pageRef.current;
    if (
      !page
      || !('IntersectionObserver' in window)
      || window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) return undefined;

    const items = page.querySelectorAll('.scroll-reveal-item');
    if (items.length === 0) return undefined;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle('scroll-reveal-visible', entry.isIntersecting);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -32px 0px' });

    page.classList.add('scroll-reveal-ready');
    items.forEach((item) => observer.observe(item));

    return () => {
      observer.disconnect();
      page.classList.remove('scroll-reveal-ready');
      items.forEach((item) => item.classList.remove('scroll-reveal-visible'));
    };
  }, []);

  return pageRef;
}
