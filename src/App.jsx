import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { ReactLenis, useLenis } from 'lenis/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

import Loader from './components/Loader.jsx';
import Cursor from './components/Cursor.jsx';
import ParticleCanvas from './components/ParticleCanvas.jsx';
import ScrollProgress from './components/ScrollProgress.jsx';
import Nav from './components/Nav.jsx';
import Footer from './components/Footer.jsx';

import Home from './pages/Home.jsx';
import Inquire from './pages/Inquire.jsx';
import Verify from './pages/Verify.jsx';

gsap.registerPlugin(ScrollTrigger, useGSAP);

function LenisGSAPBridge() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;

    lenis.on('scroll', ScrollTrigger.update);

    const update = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);
    ScrollTrigger.refresh();

    return () => {
      gsap.ticker.remove(update);
      lenis.off('scroll', ScrollTrigger.update);
    };
  }, [lenis]);

  return null;
}

function ScrollReset() {
  const lenis = useLenis();
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) return;
    if (lenis) lenis.scrollTo(0, { immediate: true });
    ScrollTrigger.refresh();
  }, [pathname, hash, lenis]);

  return null;
}

function HashScroll() {
  const lenis = useLenis();
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) return;

    let cancelled = false;

    const scrollToTarget = (attempt = 0) => {
      if (cancelled) return;
      const target = document.querySelector(hash);
      if (target) {
        ScrollTrigger.refresh();
        if (lenis) {
          lenis.scrollTo(target, { offset: -80 });
        } else {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      } else if (attempt < 20) {
        setTimeout(() => scrollToTarget(attempt + 1), 100);
      }
    };

    const timer = setTimeout(() => scrollToTarget(), 100);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [pathname, hash, lenis]);

  return null;
}

export default function App() {
  return (
    <ReactLenis root options={{ lerp: 0.1, duration: 1.2, smoothWheel: true, autoRaf: false }}>
      <LenisGSAPBridge />
      <ScrollReset />
      <HashScroll />

      <Loader />
      <Cursor />
      <ParticleCanvas />
      <ScrollProgress />
      <Nav />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/inquire" element={<Inquire />} />
        <Route path="/verify" element={<Verify />} />
      </Routes>

      <Footer />
    </ReactLenis>
  );
}
