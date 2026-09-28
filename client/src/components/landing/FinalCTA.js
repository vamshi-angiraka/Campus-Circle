import { useNavigate } from 'react-router-dom';
import useInViewReveal from '../../hooks/useInViewReveal';

export default function FinalCTA() {
  const navigate = useNavigate();
  const [ref, inView] = useInViewReveal();
  return (
    <section className="cc-section">
      <div className="cc-container">
        <div ref={ref} className={`cc-final-cta${inView ? ' cc-reveal-visible' : ' cc-reveal-hidden'}`}>
          <div className="cc-final-cta-content">
            <h2>Ready to Join Your Campus Circle?</h2>
            <p>Buy what you need. Sell what you don&apos;t. Connect with students around you.</p>
            <div className="cc-final-cta-buttons">
              <button className="cc-btn cc-btn-primary" onClick={() => navigate('/signup')}>
                Create Your Account
              </button>
              <button className="cc-btn cc-btn-ghost" onClick={() => navigate('/login')}>
                Login
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
