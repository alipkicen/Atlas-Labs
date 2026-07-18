import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer>
      <div className="f-inner">
        <div>
          <div className="f-brand">Atlas</div>
          <p className="f-desc">
            High-purity research compounds engineered for scientific professionals and
            laboratories worldwide.
          </p>
        </div>
        <div>
          <p className="f-head">Navigation</p>
          <ul className="f-links">
            <li><Link to="/#about">About</Link></li>
            <li><Link to="/#products">Products</Link></li>
          </ul>
        </div>
        <div id="contact">
          <p className="f-head">Contact</p>

          <div className="f-branches">
            <a href="mailto:support@atlaslabs.my" className="f-branch">
              <span className="f-branch-badge"><span className="f-branch-icon i-email"></span></span>
              <span className="f-branch-text">support@atlaslabs.my</span>
            </a>
            <a href="https://wa.me/601125810648" target="_blank" rel="noopener" className="f-branch">
              <span className="f-branch-badge"><span className="f-branch-icon i-whatsapp"></span></span>
              <span className="f-branch-flag">🇲🇾</span>
              <span className="f-branch-text">Malaysia Branch <span className="f-branch-phone">+60 11-2581 0648</span></span>
            </a>
            <a href="https://wa.me/918220361661" target="_blank" rel="noopener" className="f-branch">
              <span className="f-branch-badge"><span className="f-branch-icon i-whatsapp"></span></span>
              <span className="f-branch-flag">🇮🇳</span>
              <span className="f-branch-text">India Branch <span className="f-branch-phone">+91 8220361661</span></span>
            </a>
            <a href="https://wa.me/6738987653" target="_blank" rel="noopener" className="f-branch">
              <span className="f-branch-badge"><span className="f-branch-icon i-whatsapp"></span></span>
              <span className="f-branch-flag">🇧🇳</span>
              <span className="f-branch-text">Brunei Branch <span className="f-branch-phone">+673 8987653</span></span>
            </a>
            <a href="https://wa.me/6588935114" target="_blank" rel="noopener" className="f-branch">
              <span className="f-branch-badge"><span className="f-branch-icon i-whatsapp"></span></span>
              <span className="f-branch-flag">🇸🇬</span>
              <span className="f-branch-text">Singapore Branch <span className="f-branch-phone">+65 88935114</span></span>
            </a>
          </div>
        </div>
      </div>
      <div className="f-bottom">
        <span className="f-copy">© 2026 Atlas Research Labs. All rights reserved.</span>
        <span className="f-note">For research purposes only.</span>
      </div>
    </footer>
  );
}
