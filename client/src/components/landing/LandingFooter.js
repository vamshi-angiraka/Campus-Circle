import { useNavigate } from 'react-router-dom';

const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

export default function LandingFooter() {
  const navigate = useNavigate();
  const year = new Date().getFullYear();

  return (
    <footer className="cc-footer">
      <div className="cc-container">
        <div className="cc-footer-grid">
          <div>
            <span className="cc-logo" style={{ cursor: 'default' }}>
              <span className="cc-logo-mark">CC</span>
              CampusCircle
              <span className="cc-logo-tag">STU-NET</span>
            </span>
            <p className="cc-footer-brand-copy">
              CampusCircle is a campus-first marketplace where verified college students buy,
              sell, rent, and exchange academic and hostel supplies safely.
            </p>
            <p className="cc-footer-quote">&ldquo;Students have it. Students need it. We connect them.&rdquo;</p>
          </div>

          <div className="cc-footer-col">
            <h4>Product</h4>
            <ul>
              <li><button onClick={() => navigate('/marketplace')}>Marketplace</button></li>
              <li><button onClick={() => navigate('/search')}>Search</button></li>
              <li><button onClick={() => navigate('/sell')}>Sell</button></li>
              <li><button onClick={() => navigate('/messages')}>Messages</button></li>
            </ul>
          </div>

          <div className="cc-footer-col">
            <h4>Company</h4>
            <ul>
              <li><button onClick={() => navigate('/about')}>About CampusCircle</button></li>
              <li><button onClick={() => scrollTo('how-it-works')}>How It Works</button></li>
              <li><button onClick={() => scrollTo('trust')}>Trust & Safety</button></li>
            </ul>
          </div>

          <div className="cc-footer-col">
            <h4>Support &amp; Legal</h4>
            <ul>
              <li><button onClick={() => navigate('/help')}>Help Center</button></li>
              <li><button onClick={() => navigate('/report-an-issue')}>Report an Issue</button></li>
              <li><button onClick={() => navigate('/privacy')}>Privacy Policy</button></li>
              <li><button onClick={() => navigate('/terms')}>Terms of Service</button></li>
            </ul>
          </div>
        </div>
        <div className="cc-footer-bottom">© {year} CampusCircle. Built for students, by students.</div>
      </div>
    </footer>
  );
}
