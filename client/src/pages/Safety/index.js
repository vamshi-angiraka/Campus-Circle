import { useNavigate } from 'react-router-dom';

export default function SafetyCenter() {
  const navigate = useNavigate();

  const items = [
    {
      title: 'Safe campus meetups',
      text: 'Meet in well-lit, public campus locations such as library entrances, student centers, and busy outdoor spaces. Let someone know where you are meeting and do not invite buyers or sellers to isolated areas.',
    },
    {
      title: 'Verify before you exchange',
      text: 'Check the seller or buyer profile, review their verified campus status, and confirm the item details before handing over cash or keys. Never share a one-time code or personal password.',
    },
    {
      title: 'Avoid suspicious payment requests',
      text: 'CampusCircle does not ask for sensitive financial details through direct messages. Do not accept off-platform payments or urgent “pay me first” requests.',
    },
    {
      title: 'Report suspicious activity',
      text: 'If a listing feels fake, a user is pressuring you, or there is inappropriate behavior, report it through the listing or user report flow and contact our support team.',
    },
    {
      title: 'Protect personal information',
      text: 'Keep your phone number, address, and student ID private until you are confident about the transaction. Avoid sharing your hostel or room details in messages.',
    },
    {
      title: 'Communicate safely',
      text: 'Keep conversations in-app, use clear item descriptions, and document the listing and agreed meetup. Do not move the conversation outside CampusCircle.',
    },
  ];

  return (
    <section className="cc-page cc-page-safety">
      <div className="cc-panel-header cc-panel-header-page">
        <div>
          <p className="cc-page-kicker">Safety Center</p>
          <h1>Stay Safe on Campus</h1>
        </div>
        <button type="button" className="cc-dash-btn-secondary cc-dash-btn-sm" onClick={() => navigate('/dashboard')}>
          Back to dashboard
        </button>
      </div>

      <div className="cc-safety-layout">
        <div className="cc-panel cc-safety-banner">
          <strong>Meet in public campus spots and verify buyers before you hand over an item.</strong>
          <p>CampusCircle is designed for trusted student-to-student exchanges, but your safety still comes first.</p>
        </div>

        <div className="cc-safety-grid">
          {items.map((item) => (
            <article key={item.title} className="cc-panel cc-safety-item">
              <h2>{item.title}</h2>
              <p>{item.text}</p>
            </article>
          ))}
        </div>

        <div className="cc-panel cc-safety-actions">
          <h2>Need help now?</h2>
          <p>If something feels urgent or suspicious, use the report flow for the listing or contact support for guidance.</p>
          <div className="cc-safety-actions-row">
            <button type="button" className="cc-dash-btn-primary" onClick={() => navigate('/report-an-issue')}>
              Report an issue
            </button>
            <button type="button" className="cc-dash-btn-secondary" onClick={() => navigate('/help')}>
              Help & Support
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
