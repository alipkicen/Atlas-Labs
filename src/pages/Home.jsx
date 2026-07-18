import React, { useState, useEffect, useRef } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

import { useReveal } from '../hooks/useReveal';
import { useCounters } from '../hooks/useCounter';
import { useMagnetic } from '../hooks/useMagnetic';
import { PRODUCTS_META } from '../data/products';
import ProductModal from '../components/ProductModal';

gsap.registerPlugin(ScrollTrigger);

const IMAGE_MAP = {
  bpc: '/assets/product-bpc.jpg',
  mots: '/assets/product-mots.png',
  tesa: '/assets/product-tesa.png',
  ghrp: '/assets/product-ghrp.png',
  hcg: '/assets/product-hcg.png',
  igf: '/assets/product-igf.png',
  cjc: '/assets/product-cjc.png',
  pegmgf: '/assets/product-pegmgf.png',
  pt141: '/assets/product-pt141.png',
  ss31: '/assets/product-ss31.png',
  reta: '/assets/product-reta.jpg',
  lcar: '/assets/product-lcar.png',
  aicar: '/assets/product-aicar.png',
  amino: '/assets/product-amino.png',
  vip: '/assets/product-vip.png',
  selank: '/assets/product-selank.png',
  semax: '/assets/product-semax.png',
  ghk: '/assets/product-ghk.jpg',
  glut: '/assets/product-glut.webp',
  klow: '/assets/product-klow.png'
};

export default function Home() {
  const scopeRef = useRef(null);
  const [filter, setFilter] = useState('performance');
  const [openId, setOpenId] = useState(null);
  const [lastFocus, setLastFocus] = useState(null);

  useReveal(scopeRef);
  useCounters(scopeRef);
  useMagnetic(scopeRef);

  useGSAP(() => {
    const heroTl = gsap.timeline({ delay: 0.2 });
    heroTl
      .fromTo('.h-eyebrow',
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' })
      .fromTo('.h-title .inn',
        { y: '108%' },
        { y: '0%', duration: 0.75, ease: 'expo.out', stagger: 0.08 }, '-=0.3')
      .fromTo('.h-sub',
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.4')
      .fromTo('.h-btns',
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.5')
      .fromTo('.h-scroll',
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 1, ease: 'power2.out' }, '-=0.3');
  }, { scope: scopeRef });

  useEffect(() => {
    ScrollTrigger.refresh();
  }, [filter]);

  useEffect(() => {
    const orb = scopeRef.current?.querySelector('.h-orb');
    const onScroll = () => {
      if (orb) {
        orb.style.transform = `translate(-50%, calc(-60% + ${window.scrollY * 0.25}px))`;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const tilts = scopeRef.current?.querySelectorAll('.tilt');
    if (!tilts) return;

    const handlers = new Map();

    tilts.forEach(card => {
      const onMouseMove = (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transition = 'transform .08s';
        card.style.transform = `perspective(1400px) rotateY(${x * 4}deg) rotateX(${-(y * 2.5)}deg) scale3d(1.008,1.008,1.008)`;
      };
      const onMouseLeave = () => {
        card.style.transition = 'transform .6s cubic-bezier(.16,1,.3,1)';
        card.style.transform = 'perspective(1400px) rotateY(0deg) rotateX(0deg) scale3d(1,1,1)';
      };

      card.addEventListener('mousemove', onMouseMove);
      card.addEventListener('mouseleave', onMouseLeave);
      handlers.set(card, { onMouseMove, onMouseLeave });
    });

    return () => {
      handlers.forEach(({ onMouseMove, onMouseLeave }, card) => {
        card.removeEventListener('mousemove', onMouseMove);
        card.removeEventListener('mouseleave', onMouseLeave);
      });
    };
  }, []);

  const handleOpenModal = (id, e) => {
    setLastFocus(e.currentTarget);
    setOpenId(id);
  };

  const handleCloseModal = () => {
    setOpenId(null);
    if (lastFocus) {
      lastFocus.focus();
    }
  };

  const handleKeyDown = (id, e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleOpenModal(id, e);
    }
  };

  const activeProduct = openId ? { ...PRODUCTS_META[openId], image: IMAGE_MAP[openId] } : null;

  return (
    <div ref={scopeRef}>
      <Helmet>
        <title>Atlas Research Labs | High-Purity Research Compounds</title>
        <meta name="description" content="Atlas Research Labs supplies high-purity research peptides and compounds engineered for scientific professionals. HPLC verified, ≥98% purity, COA provided." />
        <meta name="keywords" content="research peptides, research compounds, high purity peptides, HPLC verified, BPC-157, TB-500, peptide science, Atlas Research Labs" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://www.atlaslabs.my/" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Atlas Research Labs" />
        <meta property="og:title" content="Atlas Research Labs | High-Purity Research Compounds" />
        <meta property="og:description" content="High-purity research peptides and compounds engineered for scientific professionals. HPLC verified, ≥98% purity, COA provided." />
        <meta property="og:url" content="https://www.atlaslabs.my/" />
        <meta property="og:image" content="https://www.atlaslabs.my/assets/atlas-statue.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Atlas Research Labs | High-Purity Research Compounds" />
        <meta name="twitter:description" content="High-purity research peptides and compounds engineered for scientific professionals. HPLC verified, ≥98% purity, COA provided." />
        <meta name="twitter:image" content="https://www.atlaslabs.my/assets/atlas-statue.png" />
      </Helmet>

      {/* HERO */}
      <section className="hero">
        <div className="h-grid"></div>
        <div className="h-orb"></div>
        <div className="h-line"></div>
        <div className="h-line"></div>

        <p className="h-eyebrow">Purity &nbsp;·&nbsp; Potency &nbsp;·&nbsp; Performance</p>

        <h1 className="h-title">
          <span className="wrd"><span className="inn" style={{ animationDelay: '.5s' }}>Premium</span></span>&nbsp;<span className="wrd"><span className="inn" style={{ animationDelay: '.65s' }}>Research</span></span>
          <br />
          <span className="wrd h-gold"><span className="inn" style={{ animationDelay: '.82s' }}>Peptides</span></span>&nbsp;<span className="wrd h-gold"><span className="inn" style={{ animationDelay: '.96s' }}>&amp;</span></span>&nbsp;<span className="wrd h-gold"><span className="inn" style={{ animationDelay: '1.1s' }}>Compounds</span></span>
        </h1>

        <p className="h-sub">High-purity research compounds engineered for scientific professionals worldwide.</p>

        <div className="h-btns">
          <a href="#products" className="btn-p mag">Explore Compounds</a>
          <a href="#about" className="btn-g mag">Our Mission</a>
        </div>

        <div className="h-scroll">
          <span>Scroll</span>
          <div className="h-scroll-line"></div>
        </div>
      </section>

      {/* TICKER */}
      <div className="ticker">
        <div className="tk-track">
          <span className="tk-item"><span className="dot">✦</span>High-Purity Research Compounds</span>
          <span className="tk-item"><span className="dot">✦</span>HPLC Verified</span>
          <span className="tk-item"><span className="dot">✦</span>≥98% Purity Standard</span>
          <span className="tk-item"><span className="dot">✦</span>COA Provided</span>
          <span className="tk-item"><span className="dot">✦</span>Scientific Precision</span>
          <span className="tk-item"><span className="dot">✦</span>Metabolic Research</span>
          <span className="tk-item"><span className="dot">✦</span>Peptide Science</span>
          <span className="tk-item"><span className="dot">✦</span>Atlas Research Labs</span>
          <span className="tk-item"><span className="dot">✦</span>High-Purity Research Compounds</span>
          <span className="tk-item"><span className="dot">✦</span>HPLC Verified</span>
          <span className="tk-item"><span className="dot">✦</span>≥98% Purity Standard</span>
          <span className="tk-item"><span className="dot">✦</span>COA Provided</span>
          <span className="tk-item"><span className="dot">✦</span>Scientific Precision</span>
          <span className="tk-item"><span className="dot">✦</span>Metabolic Research</span>
          <span className="tk-item"><span className="dot">✦</span>Peptide Science</span>
          <span className="tk-item"><span className="dot">✦</span>Atlas Research Labs</span>
        </div>
      </div>

      {/* ABOUT */}
      <section className="about" id="about">
        <div className="wrap">
          <div className="about-grid">
            <div className="rv">
              <p className="s-label">About Us</p>
              <h2 className="s-title">Built on Science,<br /><em>Driven by Quality</em></h2>
            </div>
            <div className="rv d1">
              <p className="s-body">We support innovation in metabolic, biochemical, and performance-related research through the development of high-purity materials — backed by years of scientific precision and responsible development.</p>
              <a href="#commitment" className="arr">Learn More <span>→</span></a>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="products" id="products">
        <div className="prod-header rv">
          <p className="s-label" style={{ justifyContent: 'center', marginBottom: '1.4rem' }}>Products</p>
          <h2 className="s-title" style={{ fontSize: 'clamp(2.2rem,4vw,3.2rem)' }}>Featured <em>Compounds</em></h2>
        </div>

        {/* Category filter tabs */}
        <div className="cat-tabs rv">
          <button className={`cat-tab ${filter === 'performance' ? 'active' : ''}`} onClick={() => setFilter('performance')}>Performance</button>
          <button className={`cat-tab ${filter === 'metabolic' ? 'active' : ''}`} onClick={() => setFilter('metabolic')}>Metabolism</button>
          <button className={`cat-tab ${filter === 'cognitive' ? 'active' : ''}`} onClick={() => setFilter('cognitive')}>Cognitive</button>
          <button className={`cat-tab ${filter === 'regenerative' ? 'active' : ''}`} onClick={() => setFilter('regenerative')}>Regenerative</button>
        </div>

        {filter === 'performance' && (
          <>
            <div className="cat-divider rv" id="performance">
              <span className="cat-divider-label">Performance</span>
            </div>
            <div className="p-grid">
              <div className="p-box rv" style={{ '--pc': '#e8873a' }} onClick={(e) => handleOpenModal('bpc', e)} onKeyDown={(e) => handleKeyDown('bpc', e)} tabIndex="0" role="button" aria-label="View Regenerative Peptide Blend details">
                <div className="p-box-img"><img src="/assets/product-bpc.jpg" alt="Regenerative Peptide Blend" loading="lazy" /></div>
                <div className="p-box-info">
                  <p className="p-box-cat">Regenerative Peptide Blend</p>
                  <h3 className="p-box-name">BPC-157 TB 500</h3>
                </div>
                <span className="p-box-view">View Details →</span>
              </div>
              <div className="p-box rv" style={{ '--pc': '#e03a3a' }} onClick={(e) => handleOpenModal('mots', e)} onKeyDown={(e) => handleKeyDown('mots', e)} tabIndex="0" role="button" aria-label="View Mitochondrial Peptide details">
                <div className="p-box-img"><img src="/assets/product-mots.png" alt="Mitochondrial Peptide" loading="lazy" /></div>
                <div className="p-box-info">
                  <p className="p-box-cat">Mitochondrial Peptide</p>
                  <h3 className="p-box-name">MOTS-c</h3>
                </div>
                <span className="p-box-view">View Details →</span>
              </div>
              <div className="p-box rv" style={{ '--pc': '#6ea8c9' }} onClick={(e) => handleOpenModal('tesa', e)} onKeyDown={(e) => handleKeyDown('tesa', e)} tabIndex="0" role="button" aria-label="View Growth Hormone Secretagogue details">
                <div className="p-box-img"><img src="/assets/product-tesa.png" alt="Growth Hormone Secretagogue" loading="lazy" /></div>
                <div className="p-box-info">
                  <p className="p-box-cat">Growth Hormone Secretagogue</p>
                  <h3 className="p-box-name">Tesamorelin</h3>
                </div>
                <span className="p-box-view">View Details →</span>
              </div>
              <div className="p-box rv" style={{ '--pc': '#4d72d9' }} onClick={(e) => handleOpenModal('ghrp', e)} onKeyDown={(e) => handleKeyDown('ghrp', e)} tabIndex="0" role="button" aria-label="View Growth Hormone Secretagogue Peptide details">
                <div className="p-box-img"><img src="/assets/product-ghrp.png" alt="Growth Hormone Secretagogue Peptide" loading="lazy" /></div>
                <div className="p-box-info">
                  <p className="p-box-cat">Growth Hormone Secretagogue Peptide</p>
                  <h3 className="p-box-name">GHRP-6 Acetate</h3>
                </div>
                <span className="p-box-view">View Details →</span>
              </div>
              <div className="p-box rv" style={{ '--pc': '#c0394d' }} onClick={(e) => handleOpenModal('hcg', e)} onKeyDown={(e) => handleKeyDown('hcg', e)} tabIndex="0" role="button" aria-label="View Peptide Hormone details">
                <div className="p-box-img"><img src="/assets/product-hcg.png" alt="Peptide Hormone" loading="lazy" /></div>
                <div className="p-box-info">
                  <p className="p-box-cat">Peptide Hormone</p>
                  <h3 className="p-box-name">HCG 5000iu</h3>
                </div>
                <span className="p-box-view">View Details →</span>
              </div>
              <div className="p-box rv" style={{ '--pc': '#1e5ba8' }} onClick={(e) => handleOpenModal('igf', e)} onKeyDown={(e) => handleKeyDown('igf', e)} tabIndex="0" role="button" aria-label="View Growth Factor Peptide details">
                <div className="p-box-img"><img src="/assets/product-igf.png" alt="Growth Factor Peptide" loading="lazy" /></div>
                <div className="p-box-info">
                  <p className="p-box-cat">Growth Factor Peptide</p>
                  <h3 className="p-box-name">IGF-1 LR3</h3>
                </div>
                <span className="p-box-view">View Details →</span>
              </div>
              <div className="p-box rv" style={{ '--pc': '#a8a8a8' }} onClick={(e) => handleOpenModal('cjc', e)} onKeyDown={(e) => handleKeyDown('cjc', e)} tabIndex="0" role="button" aria-label="View Growth Hormone Peptide Blend details">
                <div className="p-box-img"><img src="/assets/product-cjc.png" alt="Growth Hormone Peptide Blend" loading="lazy" /></div>
                <div className="p-box-info">
                  <p className="p-box-cat">Growth Hormone Peptide Blend</p>
                  <h3 className="p-box-name">CJC-1295 + Ipamorelin</h3>
                </div>
                <span className="p-box-view">View Details →</span>
              </div>
              <div className="p-box rv" style={{ '--pc': '#4a5568' }} onClick={(e) => handleOpenModal('pegmgf', e)} onKeyDown={(e) => handleKeyDown('pegmgf', e)} tabIndex="0" role="button" aria-label="View Regenerative Research Peptide details">
                <div className="p-box-img"><img src="/assets/product-pegmgf.png" alt="Regenerative Research Peptide" loading="lazy" /></div>
                <div className="p-box-info">
                  <p className="p-box-cat">Regenerative Research Peptide</p>
                  <h3 className="p-box-name">PEG-MGF</h3>
                </div>
                <span className="p-box-view">View Details →</span>
              </div>
              <div className="p-box rv" style={{ '--pc': '#8b3a8b' }} onClick={(e) => handleOpenModal('pt141', e)} onKeyDown={(e) => handleKeyDown('pt141', e)} tabIndex="0" role="button" aria-label="View Neuroregulatory Peptide details">
                <div className="p-box-img"><img src="/assets/product-pt141.png" alt="Neuroregulatory Peptide" loading="lazy" /></div>
                <div className="p-box-info">
                  <p className="p-box-cat">Neuroregulatory Peptide</p>
                  <h3 className="p-box-name">PT-141 (Bremelanotide)</h3>
                </div>
                <span className="p-box-view">View Details →</span>
              </div>
              <div className="p-box rv" style={{ '--pc': '#2d5a3d' }} onClick={(e) => handleOpenModal('ss31', e)} onKeyDown={(e) => handleKeyDown('ss31', e)} tabIndex="0" role="button" aria-label="View Mitochondrial Support Peptide details">
                <div className="p-box-img"><img src="/assets/product-ss31.png" alt="Mitochond Support Peptide" loading="lazy" /></div>
                <div className="p-box-info">
                  <p className="p-box-cat">Mitochondrial Support Peptide</p>
                  <h3 className="p-box-name">SS-31 (Elamipretide)</h3>
                </div>
                <span className="p-box-view">View Details →</span>
              </div>
            </div>
          </>
        )}

        {filter === 'metabolic' && (
          <>
            <div className="cat-divider rv" id="metabolic">
              <span className="cat-divider-label">Metabolism</span>
            </div>
            <div className="p-grid">
              <div className="p-box rv" style={{ '--pc': '#5cb870' }} onClick={(e) => handleOpenModal('reta', e)} onKeyDown={(e) => handleKeyDown('reta', e)} tabIndex="0" role="button" aria-label="View Featured Compound details">
                <div className="p-box-img"><img src="/assets/product-reta.jpg" alt="Featured Compound" loading="lazy" /></div>
                <div className="p-box-info">
                  <p className="p-box-cat">Featured Compound</p>
                  <h3 className="p-box-name">Retatrutide</h3>
                </div>
                <span className="p-box-view">View Details →</span>
              </div>
              <div className="p-box rv" style={{ '--pc': '#9eb8d0' }} onClick={(e) => handleOpenModal('lcar', e)} onKeyDown={(e) => handleKeyDown('lcar', e)} tabIndex="0" role="button" aria-label="View Metabolic Support Compound details">
                <div className="p-box-img"><img src="/assets/product-lcar.png" alt="Metabolic Support Compound" loading="lazy" /></div>
                <div className="p-box-info">
                  <p className="p-box-cat">Metabolic Support Compound</p>
                  <h3 className="p-box-name">L-Carnitine</h3>
                </div>
                <span className="p-box-view">View Details →</span>
              </div>
              <div className="p-box rv" style={{ '--pc': '#3a3a3a' }} onClick={(e) => handleOpenModal('aicar', e)} onKeyDown={(e) => handleKeyDown('aicar', e)} tabIndex="0" role="button" aria-label="View Metabolic Research Compound details">
                <div className="p-box-img"><img src="/assets/product-aicar.png" alt="Metabolic Research Compound" loading="lazy" /></div>
                <div className="p-box-info">
                  <p className="p-box-cat">Metabolic Research Compound</p>
                  <h3 className="p-box-name">AICAR</h3>
                </div>
                <span className="p-box-view">View Details →</span>
              </div>
              <div className="p-box rv" style={{ '--pc': '#d97706' }} onClick={(e) => handleOpenModal('amino', e)} onKeyDown={(e) => handleKeyDown('amino', e)} tabIndex="0" role="button" aria-label="View Metabolic Research Compound details">
                <div className="p-box-img"><img src="/assets/product-amino.png" alt="Metabolic Research Compound" loading="lazy" /></div>
                <div className="p-box-info">
                  <p className="p-box-cat">Metabolic Research Compound</p>
                  <h3 className="p-box-name">5-Amino-1MQ</h3>
                </div>
                <span className="p-box-view">View Details →</span>
              </div>
            </div>
          </>
        )}

        {filter === 'cognitive' && (
          <>
            <div className="cat-divider rv" id="cognitive">
              <span className="cat-divider-label">Cognitive</span>
            </div>
            <div className="p-grid">
              <div className="p-box rv" style={{ '--pc': '#ffd700' }} onClick={(e) => handleOpenModal('vip', e)} onKeyDown={(e) => handleKeyDown('vip', e)} tabIndex="0" role="button" aria-label="View Regulatory Neuropeptide details">
                <div className="p-box-img"><img src="/assets/product-vip.png" alt="Regulatory Neuropeptide" loading="lazy" /></div>
                <div className="p-box-info">
                  <p className="p-box-cat">Regulatory Neuropeptide</p>
                  <h3 className="p-box-name" dangerouslySetInnerHTML={{ __html: 'VIP <span class="vip-exclusive">Exclusive</span>' }}></h3>
                </div>
                <span className="p-box-view">View Details →</span>
              </div>
              <div className="p-box rv" style={{ '--pc': '#2a9b9d' }} onClick={(e) => handleOpenModal('selank', e)} onKeyDown={(e) => handleKeyDown('selank', e)} tabIndex="0" role="button" aria-label="View Cognitive Support Peptide details">
                <div className="p-box-img"><img src="/assets/product-selank.png" alt="Cognitive Support Peptide" loading="lazy" /></div>
                <div className="p-box-info">
                  <p className="p-box-cat">Cognitive Support Peptide</p>
                  <h3 className="p-box-name">SELANK</h3>
                </div>
                <span className="p-box-view">View Details →</span>
              </div>
              <div className="p-box rv" style={{ '--pc': '#4338ca' }} onClick={(e) => handleOpenModal('semax', e)} onKeyDown={(e) => handleKeyDown('semax', e)} tabIndex="0" role="button" aria-label="View Cognitive Support Peptide details">
                <div className="p-box-img"><img src="/assets/product-semax.png" alt="Cognitive Support Peptide" loading="lazy" /></div>
                <div className="p-box-info">
                  <p className="p-box-cat">Cognitive Support Peptide</p>
                  <h3 className="p-box-name">SEMAX</h3>
                </div>
                <span className="p-box-view">View Details →</span>
              </div>
            </div>
          </>
        )}

        {filter === 'regenerative' && (
          <>
            <div className="cat-divider rv" id="regenerative">
              <span className="cat-divider-label">Regenerative</span>
            </div>
            <div className="p-grid">
              <div className="p-box rv" style={{ '--pc': '#d966a0' }} onClick={(e) => handleOpenModal('ghk', e)} onKeyDown={(e) => handleKeyDown('ghk', e)} tabIndex="0" role="button" aria-label="View Copper Peptide (Tripeptide-1) details">
                <div className="p-box-img"><img src="/assets/product-ghk.jpg" alt="Copper Peptide (Tripeptide-1)" loading="lazy" /></div>
                <div className="p-box-info">
                  <p className="p-box-cat">Copper Peptide (Tripeptide-1)</p>
                  <h3 className="p-box-name">GHK-Cu 100mg</h3>
                </div>
                <span className="p-box-view">View Details →</span>
              </div>
              <div className="p-box rv" style={{ '--pc': '#c9a96e' }} onClick={(e) => handleOpenModal('glut', e)} onKeyDown={(e) => handleKeyDown('glut', e)} tabIndex="0" role="button" aria-label="View Antioxidant Peptide details">
                <div className="p-box-img"><img src="/assets/product-glut.webp" alt="Antioxidant Peptide" loading="lazy" /></div>
                <div className="p-box-info">
                  <p className="p-box-cat">Antioxidant Peptide</p>
                  <h3 className="p-box-name">Glutathione</h3>
                </div>
                <span className="p-box-view">View Details →</span>
              </div>
              <div className="p-box rv" style={{ '--pc': '#6b3fa0' }} onClick={(e) => handleOpenModal('klow', e)} onKeyDown={(e) => handleKeyDown('klow', e)} tabIndex="0" role="button" aria-label="View Regenerative Peptide Blend details">
                <div className="p-box-img"><img src="/assets/product-klow.png" alt="Regenerative Peptide Blend" loading="lazy" /></div>
                <div className="p-box-info">
                  <p className="p-box-cat">Regenerative Peptide Blend</p>
                  <h3 className="p-box-name">KLOW</h3>
                </div>
                <span className="p-box-view">View Details →</span>
              </div>
            </div>
          </>
        )}

        <ProductModal product={activeProduct} onClose={handleCloseModal} />
      </section>

      {/* COMMITMENT */}
      <section className="commit" id="commitment">
        <div className="wrap">
          <div className="c-head">
            <div className="rv">
              <p className="s-label">Why Atlas</p>
              <h2 className="s-title">Our <em>Commitment</em></h2>
            </div>
            <p className="c-note rv d1">Every compound we produce is rigorously tested, transparently documented, and built for the demands of serious scientific research.</p>
          </div>
          <div className="c-grid">
            <div className="c-item rv">
              <div className="c-num" data-count="98" data-pre="≥" data-suf="%">≥0%</div>
              <p className="c-ver">Purity Verified</p>
              <p className="c-cname">Purity Standards</p>
              <p className="c-cdesc">Advanced purification and strict quality testing across every batch.</p>
            </div>
            <div className="c-item rv d1">
              <div className="c-num" style={{ fontSize: '3.2rem', letterSpacing: '.04em' }}>HPLC</div>
              <p className="c-ver">Verified</p>
              <p className="c-cname">Research & Development</p>
              <p className="c-cdesc">Continuously refined formulations through cutting-edge analytical technologies.</p>
            </div>
            <div className="c-item rv d2">
              <div className="c-num" style={{ fontSize: '3.2rem', letterSpacing: '.04em' }}>COA</div>
              <p className="c-ver">Provided</p>
              <p className="c-cname">Transparency</p>
              <p className="c-cdesc">Lasting relationships built on consistency and product integrity.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta" id="inquire">
        <div className="cta-orb"></div>
        <div className="wrap">
          <div className="rv">
            <h2 className="cta-title">Elevate Your <em>Research</em></h2>
            <p className="cta-sub">Compounds built on scientific precision and uncompromising quality.</p>
            <div className="cta-btns">
              <Link to="/inquire" className="btn-p mag">Inquire Now</Link>
              <a href="#products" className="btn-g mag">Browse Compounds</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
