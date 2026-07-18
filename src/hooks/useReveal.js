import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function useReveal(scopeRef, deps = []) {
  useGSAP(
    () => {
      gsap.utils.toArray('.rv').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            delay: el.classList.contains('d1')
              ? 0.1
              : el.classList.contains('d2')
              ? 0.22
              : el.classList.contains('d3')
              ? 0.34
              : 0,
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
          }
        );
      });

      ScrollTrigger.refresh();
    },
    { scope: scopeRef, dependencies: deps }
  );
}
