import { useNavigate } from 'react-router-dom';
import './auth.css';
import { ChevronLeftIcon, ShieldCheckIcon, XIcon } from '../icons';
import AuthSideArt from './AuthSideArt';

export default function AuthShell({
  step,
  totalSteps = 5,
  stepLabel,
  title,
  description,
  onBack,
  closeTo = '/',
  children,
}) {
  const navigate = useNavigate();
  const showProgress = typeof step === 'number';

  return (
    <div className="cc-auth-page">
      <div className="cc-auth-shell">
        <aside className="cc-auth-side" aria-hidden="true">
          <div className="cc-auth-side-art">
            <AuthSideArt />
          </div>
          <div className="cc-auth-side-content">
            <span className="cc-auth-brand">
              CampusCircle<span className="cc-brand-accent">.</span>
            </span>
            <p className="cc-auth-side-copy">
              Join a growing community of verified college students buying, selling, renting and
              exchanging textbooks, calculators, lab coats and hostel gear.
            </p>
            <span className="cc-auth-badge">
              <ShieldCheckIcon /> Student-verified network
            </span>
          </div>
        </aside>

        <div className="cc-auth-main">
          <div className="cc-auth-top">
            {showProgress ? (
              <>
                <div className="cc-auth-progress-track">
                  <div
                    className="cc-auth-progress-fill"
                    style={{ width: `${(step / totalSteps) * 100}%` }}
                  />
                </div>
                <span className="cc-auth-step-count">
                  Step {step} of {totalSteps}
                </span>
              </>
            ) : (
              <span />
            )}
            <button
              type="button"
              className="cc-auth-close"
              aria-label="Close and return to home"
              onClick={() => navigate(closeTo)}
            >
              <XIcon width={16} height={16} />
            </button>
          </div>

          {onBack && (
            <button type="button" className="cc-auth-back" onClick={onBack}>
              <ChevronLeftIcon width={15} height={15} /> Back
            </button>
          )}

          <div className="cc-auth-body">
            {stepLabel && <span className="cc-visually-hidden">{stepLabel}</span>}
            <h1 className="cc-auth-title">{title}</h1>
            {description && <p className="cc-auth-description">{description}</p>}
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
