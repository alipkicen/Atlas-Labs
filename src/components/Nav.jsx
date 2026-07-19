import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useLenis } from 'lenis/react';

export default function Nav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const lenis = useLenis();

  const scrollToId = (id) => {
    const target = document.getElementById(id);
    if (!target) return;
    if (lenis) {
      lenis.scrollTo(target, { offset: -80 });
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const goToSection = (e, id) => {
    e.preventDefault();
    close();
    if (pathname === '/') {
      scrollToId(id);
    } else {
      navigate('/#' + id);
    }
  };

  return (
    <>
      <div className={'mob-menu' + (open ? ' open' : '')} id="mobMenu">
        <Link to="/#about" className="ml" onClick={(e) => goToSection(e, 'about')}>About</Link>
        <Link to="/#products" className="ml" onClick={(e) => goToSection(e, 'products')}>Products</Link>
        <Link to="/verify" className="ml" onClick={close}>Verify</Link>
        <Link to="/#contact" className="ml" onClick={(e) => goToSection(e, 'contact')}>Contact</Link>
        <Link to="/inquire" className="ml" onClick={close} style={{ color: 'var(--accent)' }}>Inquire</Link>
      </div>

      <nav id="nav">
        <Link to="/" className="n-logo mag" style={{ display: 'flex', alignItems: 'center' }}>
          <img
            src="/assets/logo.png"
            alt="Atlas Research Labs"
            style={{
              height: '38px',
              width: '38px',
              objectFit: 'contain',
              display: 'block',
              filter: 'drop-shadow(0 0 6px rgba(201,169,110,.45))',
            }}
          />
          <span
            style={{
              fontFamily: "'Syne',sans-serif",
              fontWeight: 800,
              fontSize: '.85rem',
              letterSpacing: '.3em',
              textTransform: 'uppercase',
              color: 'var(--white)',
              marginLeft: '.85rem',
            }}
          >
            Atlas Research Labs
          </span>
        </Link>
        <ul className="n-links">
          <li><Link to="/#about" onClick={(e) => goToSection(e, 'about')}>About</Link></li>
          <li><Link to="/#products" onClick={(e) => goToSection(e, 'products')}>Products</Link></li>
          <li><Link to="/verify">Verify</Link></li>
          <li><Link to="/#contact" onClick={(e) => goToSection(e, 'contact')}>Contact</Link></li>
        </ul>
        <Link to="/inquire" className="n-cta mag">Inquire</Link>
        <button
          className={'hbg' + (open ? ' open' : '')}
          id="hbg"
          aria-label="Menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span></span><span></span><span></span>
        </button>
      </nav>
    </>
  );
}
