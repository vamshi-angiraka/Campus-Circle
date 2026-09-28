import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './landing.css';
import { MenuIcon, XIcon } from '../icons';

const NAV_LINKS = [
  { label: 'Home', target: 'home' },
  { label: 'Features', target: 'features' },
  { label: 'How It Works', target: 'how-it-works' },
  { label: 'Trust & Safety', target: 'trust' },
];

export default function LandingHeader() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const scrollTo = (id) => {
    setMenuOpen(false);
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header className="cc-header">
      <div className="cc-container cc-header-inner">
        <button className="cc-logo" onClick={() => scrollTo('home')} aria-label="CampusCircle home">
          <span className="cc-logo-mark">CC</span>
          CampusCircle
          <span className="cc-logo-tag">STU-NET</span>
        </button>

        <nav aria-label="Primary">
          <ul className="cc-nav-desktop">
            {NAV_LINKS.map((link) => (
              <li key={link.target}>
                <button onClick={() => scrollTo(link.target)}>{link.label}</button>
              </li>
            ))}
            <li>
              <button onClick={() => navigate('/marketplace')}>Marketplace</button>
            </li>
          </ul>
        </nav>

        <div className="cc-header-actions">
          <button className="cc-btn-inline cc-btn-inline-ghost" onClick={() => navigate('/login')}>
            Login
          </button>
          <button className="cc-btn-inline cc-btn-inline-primary" onClick={() => navigate('/signup')}>
            Create Account
          </button>
        </div>

        <button
          className="cc-menu-toggle"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <XIcon width={20} height={20} /> : <MenuIcon width={20} height={20} />}
        </button>
      </div>

      <div className={`cc-mobile-menu${menuOpen ? ' cc-open' : ''}`}>
        {NAV_LINKS.map((link) => (
          <button key={link.target} onClick={() => scrollTo(link.target)}>{link.label}</button>
        ))}
        <button onClick={() => { setMenuOpen(false); navigate('/marketplace'); }}>Marketplace</button>
        <div className="cc-mobile-menu-actions">
          <button className="cc-btn-inline cc-btn-inline-ghost" onClick={() => navigate('/login')}>
            Login
          </button>
          <button className="cc-btn-inline cc-btn-inline-primary" onClick={() => navigate('/signup')}>
            Create Account
          </button>
        </div>
      </div>
    </header>
  );
}
