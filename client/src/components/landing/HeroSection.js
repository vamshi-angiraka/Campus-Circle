import { useNavigate } from 'react-router-dom';
import useInViewReveal from '../../hooks/useInViewReveal';
import { ArrowRightIcon, CheckCircleIcon, ShieldCheckIcon, UserPlusIcon } from '../icons';
import HeroArt from './HeroArt';

export default function HeroSection() {
  const navigate = useNavigate();
  const [ref, inView] = useInViewReveal();

  return (
    <section id="home" className="cc-hero">
      <div className="cc-container cc-hero-grid" ref={ref}>
        <div className={inView ? 'cc-reveal-visible' : 'cc-reveal-hidden'}>
          <span className="cc-hero-pill">
            <ShieldCheckIcon /> Verified Student Community Marketplace
          </span>
          <h1 className="cc-hero-title">
            Everything Your Campus Needs.
            <br />
            <span className="cc-gradient">All in One Circle.</span>
          </h1>
          <p className="cc-hero-copy">
            CampusCircle is a student-only marketplace where you can buy, sell, rent and exchange
            the things you need — directly within your campus community.
          </p>
          <p className="cc-hero-quote">&ldquo;Students have it. Students need it. We connect them.&rdquo;</p>
          <div className="cc-hero-ctas">
            <button className="cc-btn cc-btn-primary" onClick={() => navigate('/signup')}>
              Create Account <ArrowRightIcon width={18} height={18} />
            </button>
            <button className="cc-btn cc-btn-ghost" onClick={() => navigate('/login')}>
              Login
            </button>
          </div>
          <div className="cc-hero-trust">
            <span className="cc-hero-trust-item t-green"><CheckCircleIcon /> College Verified ID</span>
            <span className="cc-hero-trust-item t-blue"><UserPlusIcon /> Student-to-Student Only</span>
            <span className="cc-hero-trust-item t-orange"><ShieldCheckIcon /> Safer Campus Exchange</span>
          </div>
        </div>

        <div className={`cc-hero-visual${inView ? ' cc-reveal-visible' : ' cc-reveal-hidden'}`}>
          <div className="cc-hero-art-frame">
            <HeroArt />
          </div>
          <div className="cc-floating-card cc-floating-badge">
            <ShieldCheckIcon />
            <div>
              Student Verified
              <div style={{ fontWeight: 500, color: 'var(--cc-text-muted)', fontSize: '0.7rem' }}>
                CampusCircle Network
              </div>
            </div>
          </div>
          <div className="cc-floating-card cc-floating-listing">
            <div className="thumb" />
            <div>
              <div className="name">Sample listing preview</div>
              <div className="meta">
                <span className="price">Your price</span> · <span className="verified">Verified seller</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
