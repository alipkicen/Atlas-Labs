import { useEffect } from 'react';

export function useCounters(scopeRef, deps = []) {
  useEffect(() => {
    const root = scopeRef.current;
    if (!root) return;

    const animCount = (el, target, pre = '', suf = '', dur = 1700) => {
      let start = null;
      const step = (ts) => {
        if (!start) start = ts;
        const p = Math.min((ts - start) / dur, 1);
        const e = 1 - Math.pow(1 - p, 3);
        el.textContent = pre + Math.round(e * target) + suf;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const cntObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const el = e.target;
            animCount(
              el,
              +el.dataset.count,
              el.dataset.pre || '',
              el.dataset.suf || ''
            );
            cntObs.unobserve(el);
          }
        });
      },
      { threshold: 0.5 }
    );

    root.querySelectorAll('[data-count]').forEach((el) => cntObs.observe(el));

    return () => cntObs.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
