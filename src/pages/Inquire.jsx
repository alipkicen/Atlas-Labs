import { useRef } from 'react';
import { Helmet } from 'react-helmet-async';
import { useReveal } from '../hooks/useReveal.js';

export default function Inquire() {
  const scopeRef = useRef(null);
  useReveal(scopeRef);

  return (
    <div ref={scopeRef}>
      <Helmet>
        <title>Contact &amp; Inquire | Atlas Research Labs</title>
        <meta name="description" content="Contact Atlas Research Labs. Reach our Malaysia, India, Brunei, and Singapore branches for high-purity research compound inquiries." />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://www.atlaslabs.my/inquire" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Atlas Research Labs" />
        <meta property="og:title" content="Contact &amp; Inquire | Atlas Research Labs" />
        <meta property="og:description" content="Contact Atlas Research Labs for high-purity research compound inquiries." />
        <meta property="og:url" content="https://www.atlaslabs.my/inquire" />
        <meta property="og:image" content="https://www.atlaslabs.my/assets/atlas-statue.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Contact &amp; Inquire | Atlas Research Labs" />
        <meta name="twitter:description" content="Contact Atlas Research Labs for high-purity research compound inquiries." />
        <meta name="twitter:image" content="https://www.atlaslabs.my/assets/atlas-statue.png" />
      </Helmet>

      <section className="vpage atlas-hero">
        <div className="atlas-hero-bg"></div>
        <div className="wrap">
          <h1 className="sr-only">Contact &amp; Inquire — Atlas Research Labs</h1>

          <div className="atlas-figure">
            <img src="/assets/atlas-statue.png" alt="" className="atlas-img" aria-hidden="true" />

            <div
              className="v-panel iq-contact atlas-panel rv d1"
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '.6rem' }}
            >
              <span className="atlas-corner atlas-corner-tl"></span>
              <span className="atlas-corner atlas-corner-tr"></span>
              <span className="atlas-corner atlas-corner-bl"></span>
              <span className="atlas-corner atlas-corner-br"></span>
              <div className="atlas-panel-head">
                <h2 className="atlas-panel-title">Contact Us</h2>
                <div className="atlas-divider">
                  <span></span><span className="atlas-divider-dot"></span><span></span>
                </div>
              </div>

              <a href="mailto:support@atlaslabs.my" className="f-branch">
                <span className="f-branch-badge"><span className="f-branch-icon i-email"></span></span>
                <span className="f-branch-text">support@atlaslabs.my</span>
              </a>
              <a href="https://wa.me/601125810648" target="_blank" rel="noopener" className="f-branch">
                <span className="f-branch-badge"><span className="f-branch-icon i-whatsapp"></span></span>
                <span className="f-branch-text"><span className="f-branch-flag">🇲🇾</span> Malaysia Branch <span className="f-branch-phone">+60 11-2581 0648</span></span>
              </a>
              <a href="https://wa.me/918220361661" target="_blank" rel="noopener" className="f-branch">
                <span className="f-branch-badge"><span className="f-branch-icon i-whatsapp"></span></span>
                <span className="f-branch-text"><span className="f-branch-flag">🇮🇳</span> India Branch <span className="f-branch-phone">+91 8220361661</span></span>
              </a>
              <a href="https://wa.me/6738987653" target="_blank" rel="noopener" className="f-branch">
                <span className="f-branch-badge"><span className="f-branch-icon i-whatsapp"></span></span>
                <span className="f-branch-text"><span className="f-branch-flag">🇧🇳</span> Brunei Branch <span className="f-branch-phone">+673 8987653</span></span>
              </a>
              <a href="https://wa.me/6588935114" target="_blank" rel="noopener" className="f-branch">
                <span className="f-branch-badge"><span className="f-branch-icon i-whatsapp"></span></span>
                <span className="f-branch-text"><span className="f-branch-flag">🇸🇬</span> Singapore Branch <span className="f-branch-phone">+65 88935114</span></span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
