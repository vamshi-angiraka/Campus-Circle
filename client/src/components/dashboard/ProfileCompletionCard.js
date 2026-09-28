import { useNavigate } from 'react-router-dom';

export default function ProfileCompletionCard({ completion }) {
  const navigate = useNavigate();
  const { percentage, is_complete: isComplete } = completion;
  const circumference = 2 * Math.PI * 24;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <section className="cc-panel cc-profile-completion">
      <div className="cc-completion-ring" aria-hidden="true">
        <svg width="56" height="56" viewBox="0 0 56 56">
          <circle cx="28" cy="28" r="24" fill="none" stroke="var(--cc-ring-track)" strokeWidth="5" />
          <circle
            cx="28"
            cy="28"
            r="24"
            fill="none"
            stroke="var(--cc-primary)"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            transform="rotate(-90 28 28)"
          />
        </svg>
        <span>{percentage}%</span>
      </div>
      <div className="cc-completion-copy">
        <strong>Profile Completion</strong>
        <p>
          {isComplete
            ? 'Your profile is complete — nice work.'
            : 'Complete your profile to get better visibility and more trust.'}
        </p>
      </div>
      {!isComplete && (
        <button type="button" className="cc-dash-btn-primary cc-dash-btn-block" onClick={() => navigate('/profile')}>
          Complete Profile →
        </button>
      )}
    </section>
  );
}
