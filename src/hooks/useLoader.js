import { useEffect, useState } from 'react';

export function useLoader() {
  const [pct, setPct] = useState(0);
  const [hide, setHide] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    document.body.style.overflow = 'hidden';

    let progress = 0;
    let stepIdx = 0;
    let cancelled = false;
    const timeouts = [];
    let rafId;

    const steps = [
      { target: 22, delay: 50 },
      { target: 45, delay: 35 },
      { target: 68, delay: 55 },
      { target: 84, delay: 65 },
      { target: 94, delay: 80 },
      { target: 100, delay: 60 },
    ];

    const runStep = () => {
      if (cancelled || stepIdx >= steps.length) return;
      const { target, delay } = steps[stepIdx++];
      const increment = (target - progress) / 18;
      const tick = () => {
        if (cancelled) return;
        progress = Math.min(progress + increment, target);
        setPct(Math.round(progress));
        if (progress < target) {
          rafId = requestAnimationFrame(tick);
        } else {
          timeouts.push(setTimeout(runStep, delay));
        }
      };
      rafId = requestAnimationFrame(tick);
    };

    timeouts.push(setTimeout(runStep, 900));

    const dismiss = () => {
      if (cancelled) return;
      if (progress >= 99) {
        timeouts.push(
          setTimeout(() => {
            if (cancelled) return;
            setHide(true);
            document.body.style.overflow = '';
            timeouts.push(setTimeout(() => setRemoved(true), 950));
          }, 300)
        );
      } else {
        timeouts.push(setTimeout(dismiss, 80));
      }
    };
    timeouts.push(setTimeout(dismiss, 900));

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      timeouts.forEach(clearTimeout);
      document.body.style.overflow = '';
    };
  }, []);

  return { pct, hide, removed };
}
