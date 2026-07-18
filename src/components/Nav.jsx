import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Nav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <div className={'mob-menu' + (open ? ' open' : '')} id="mobMenu">
        <Link to="/#about" className="ml" onClick={close}>About</Link>
        <Link to="/#products" className="ml" onClick={close}>Products</Link>
        <Link to="/verify" className="ml" onClick={close}>Verify</Link>
        <Link to="/#contact" className="ml" onClick={close}>Contact</Link>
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
          <li><Link to="/#about">About</Link></li>
          <li><Link to="/#products">Products</Link></li>
          <li><Link to="/verify">Verify</Link></li>
          <li><Link to="/#contact">Contact</Link></li>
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
