import { useNavigate } from 'react-router-dom';
import LandingHeader from './LandingHeader';
import LandingFooter from './LandingFooter';
import './landing.css';

export default function InfoPage({ title, children }) {
  const navigate = useNavigate();
  return (
    <div className="cc-landing">
      <LandingHeader />
      <section className="cc-section">
        <div className="cc-container" style={{ maxWidth: 760 }}>
          <button
            className="cc-field-link"
            style={{ marginBottom: 18 }}
            onClick={() => navigate('/')}
          >
            ← Back to home
          </button>
          <h1 className="cc-section-title" style={{ textAlign: 'left', margin: '0 0 20px' }}>
            {title}
          </h1>
          <div style={{ color: 'var(--cc-text-muted)', lineHeight: 1.7, fontSize: '0.98rem' }}>
            {children}
          </div>
        </div>
      </section>
      <LandingFooter />
    </div>
  );
}
