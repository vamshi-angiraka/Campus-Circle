import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getNotificationPreferences, updateNotificationPreferences } from '../../services/userService';

const defaultPrefs = {
  email_notifications: true,
  message_notifications: true,
  offer_notifications: true,
  social_notifications: true,
  marketing_notifications: false,
};

export default function Settings() {
  const { logout } = useAuth();
  const [preferences, setPreferences] = useState(defaultPrefs);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState({ type: 'info', message: '' });

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getNotificationPreferences();
        setPreferences({ ...defaultPrefs, ...data });
      } catch {
        setStatus({ type: 'error', message: 'Unable to load your notification settings.' });
      }
    };

    load();
  }, []);

  const handleToggle = (key) => {
    setPreferences((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = async () => {
    setSaving(true);
    setStatus({ type: 'info', message: 'Saving settings…' });

    try {
      await updateNotificationPreferences(preferences);
      setStatus({ type: 'success', message: 'Preferences saved.' });
    } catch (error) {
      setStatus({ type: 'error', message: error?.response?.data?.detail || 'Settings could not be saved.' });
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    window.location.assign('/login');
  };

  return (
    <section className="cc-page cc-page-settings">
      <div className="cc-panel-header cc-panel-header-page">
        <div>
          <p className="cc-page-kicker">Settings</p>
          <h1>Account & preferences</h1>
        </div>
      </div>

      <div className="cc-settings-shell">
        <div className="cc-panel cc-settings-card">
          <div className="cc-settings-card-header">
            <h2>Notifications</h2>
            {status.message && <span className={`cc-status-pill ${status.type}`}>{status.message}</span>}
          </div>

          <ul className="cc-settings-list">
            {Object.entries({
              email_notifications: 'Email notifications',
              message_notifications: 'Messages',
              offer_notifications: 'Offers and updates',
              social_notifications: 'Community activity',
              marketing_notifications: 'Marketing and campus news',
            }).map(([key, label]) => (
              <li key={key}>
                <input
                  type="checkbox"
                  checked={Boolean(preferences[key])}
                  onChange={() => handleToggle(key)}
                  aria-label={label}
                />
                <div>
                  <strong>{label}</strong>
                </div>
              </li>
            ))}
          </ul>

          <div className="cc-form-actions">
            <button type="button" className="cc-dash-btn-primary" onClick={handleSave} disabled={saving}>
              {saving ? 'Saving…' : 'Save settings'}
            </button>
          </div>
        </div>

        <div className="cc-panel cc-settings-card">
          <div className="cc-settings-card-header">
            <h2>Privacy & security</h2>
          </div>
          <p>Use CampusCircle within the app. Keep personal information private and handle exchanges in safe, public, campus-visible locations.</p>
          <button type="button" className="cc-dash-btn-secondary" onClick={handleLogout}>Log out</button>
        </div>
      </div>
    </section>
  );
}
