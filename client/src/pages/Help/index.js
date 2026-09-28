import { useNavigate } from 'react-router-dom';
import InfoPage from '../../components/landing/InfoPage';

const faqs = [
  {
    question: 'How do I create and verify my account?',
    answer: 'Tap Create Account, verify your mobile number with OTP, upload your college ID, fill in your student details, and choose a secure password. Verification status will update after review.',
  },
  {
    question: 'Why is my profile still incomplete?',
    answer: 'Your account can be active even before every profile field is complete. Add your department, year, and bio to improve trust, visibility, and search discovery.',
  },
  {
    question: 'How do I stay safe while buying or selling?',
    answer: 'Meet in public campus locations, use in-app messaging, verify the other user’s details, and never accept requests for off-platform payment or personal information.',
  },
  {
    question: 'What do I do if a listing feels suspicious?',
    answer: 'Report the listing or user directly from the listing page or contact support with screenshots and details so our moderation team can review it.',
  },
];

export default function Help() {
  const navigate = useNavigate();

  return (
    <InfoPage title="Help & Support">
      <p>
        Need a hand with CampusCircle? This is your hub for account help, marketplace guidance, and safety support.
      </p>

      <div style={{ display: 'grid', gap: 18, marginTop: 18 }}>
        <div style={{ padding: 18, border: '1px solid rgba(255,255,255,0.08)', borderRadius: 16 }}>
          <h3 style={{ marginTop: 0 }}>Frequently asked questions</h3>
          {faqs.map((item) => (
            <div key={item.question} style={{ marginBottom: 14 }}>
              <strong>{item.question}</strong><br />
              <span>{item.answer}</span>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
          <div style={{ padding: 18, border: '1px solid rgba(255,255,255,0.08)', borderRadius: 16 }}>
            <strong>Account & login</strong>
            <ul style={{ margin: '10px 0 0 18px', padding: 0, lineHeight: 1.8 }}>
              <li>Recover your password using the login flow.</li>
              <li>Review your college verification status.</li>
              <li>Update your profile details securely.</li>
            </ul>
          </div>
          <div style={{ padding: 18, border: '1px solid rgba(255,255,255,0.08)', borderRadius: 16 }}>
            <strong>Marketplace guidance</strong>
            <ul style={{ margin: '10px 0 0 18px', padding: 0, lineHeight: 1.8 }}>
              <li>List items with clear photos and honest descriptions.</li>
              <li>Use campus-safe meetups and verified exchanges.</li>
              <li>Keep messages in-app to preserve documentation.</li>
            </ul>
          </div>
          <div style={{ padding: 18, border: '1px solid rgba(255,255,255,0.08)', borderRadius: 16 }}>
            <strong>Reporting & support</strong>
            <ul style={{ margin: '10px 0 0 18px', padding: 0, lineHeight: 1.8 }}>
              <li>Report suspicious listings or messages.</li>
              <li>Use the Safety Center for trusted meetup guidance.</li>
              <li>Contact support for account or moderation help.</li>
            </ul>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 8 }}>
          <button type="button" className="cc-dash-btn-primary" onClick={() => navigate('/safety')}>Safety Center</button>
          <button type="button" className="cc-dash-btn-secondary" onClick={() => navigate('/report-an-issue')}>Report an issue</button>
          <button type="button" className="cc-dash-btn-secondary" onClick={() => navigate('/contact')}>Contact support</button>
        </div>
      </div>
    </InfoPage>
  );
}
