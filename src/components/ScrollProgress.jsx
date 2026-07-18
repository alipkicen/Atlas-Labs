import { useEffect, useRef } from 'react';

export default function ScrollProgress() {
  const progRef = useRef(null);

  useEffect(() => {
    const prog = progRef.current;
    const nav = document.getElementById('nav');

    const onScroll = () => {
      const pct =
        (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
      if (prog) prog.style.width = pct + '%';
      if (nav) nav.classList.toggle('stuck', window.scrollY > 50);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return <div id="prog" ref={progRef}></div>;
}
