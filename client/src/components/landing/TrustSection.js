import useInViewReveal from '../../hooks/useInViewReveal';
import { CheckCircleIcon, ShieldCheckIcon } from '../icons';

const TRUST_ITEMS = [
  'College ID Verification',
  'Verified Student Profiles',
  'Ratings & Reviews',
  'Report Suspicious Listing',
  'Report Fraud User',
  'Safer Campus Exchange',
];

export default function TrustSection() {
  const [ref, inView] = useInViewReveal();
  return (
    <section id="trust" className="cc-section">
      <div className="cc-container">
        <div
          ref={ref}
          className={`cc-trust-panel${inView ? ' cc-reveal-visible' : ' cc-reveal-hidden'}`}
        >
          <span className="cc-trust-badge"><CheckCircleIcon /> Verified Community</span>
          <h2 className="cc-section-title" style={{ marginBottom: 10 }}>
            Built for Students. Verified for Trust.
          </h2>
          <p className="cc-section-subtitle" style={{ marginBottom: 0 }}>
            Designed specifically for safer campus-to-campus exchanges within verified college
            student networks.
          </p>
          <div className="cc-trust-grid">
            {TRUST_ITEMS.map((item) => (
              <div key={item} className="cc-trust-item">
                <ShieldCheckIcon /> {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
