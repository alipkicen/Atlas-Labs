import { useEffect } from 'react';
import gsap from 'gsap';

export function useMagnetic(scopeRef) {
  useEffect(() => {
    const root = scopeRef?.current || document;
    const elements = root.querySelectorAll('.mag, .btn-p, .btn-g, .n-cta');
    
    const handlers = new Map();

    elements.forEach(el => {
      const onMouseMove = (e) => {
        const r = el.getBoundingClientRect();
        const dx = (e.clientX - r.left - r.width / 2) * 0.35;
        const dy = (e.clientY - r.top - r.height / 2) * 0.35;
        gsap.to(el, { x: dx, y: dy, duration: 0.25, ease: 'power2.out' });
        gsap.to('#cur-ring', { scale: 1.8, borderColor: 'var(--accent)', duration: 0.2 });
      };

      const onMouseLeave = () => {
        gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.4)' });
        gsap.to('#cur-ring', { scale: 1, borderColor: 'rgba(201,169,110,.45)', duration: 0.35 });
      };

      el.addEventListener('mousemove', onMouseMove);
      el.addEventListener('mouseleave', onMouseLeave);
      
      handlers.set(el, { onMouseMove, onMouseLeave });
    });

    return () => {
      handlers.forEach(({ onMouseMove, onMouseLeave }, el) => {
        el.removeEventListener('mousemove', onMouseMove);
        el.removeEventListener('mouseleave', onMouseLeave);
      });
    };
  }, [scopeRef]);
}
