import { useNavigate } from 'react-router-dom';
import { HandshakeIcon } from '../icons';

export default function WelcomeHero({ userName }) {
  const navigate = useNavigate();
  const firstName = userName ? userName.trim().split(/\s+/)[0] : null;

  return (
    <section className="cc-hero-card">
      <div className="cc-hero-copy">
        <span className="cc-hero-greeting">👋 Welcome back{firstName ? `, ${firstName}` : ''}</span>
        <h1>
          Find Great Deals,
          <br />
          <span>Make New Connections</span>
        </h1>
        <p>Browse, buy, sell and connect with fellow students in your campus community.</p>
        <div className="cc-hero-actions">
          <button type="button" className="cc-dash-btn-primary" onClick={() => navigate('/marketplace')}>
            Explore Marketplace →
          </button>
          <button type="button" className="cc-dash-btn-secondary" onClick={() => navigate('/sell')}>
            Sell an Item
          </button>
        </div>
      </div>
      <div className="cc-hero-side-card">
        <HandshakeIcon width={22} height={22} />
        <strong>Same Campus, Bigger Opportunities</strong>
        <p>Direct handovers with verified peers in your college.</p>
      </div>
    </section>
  );
}
