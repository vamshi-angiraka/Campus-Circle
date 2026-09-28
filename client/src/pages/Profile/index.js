import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { updateCurrentUser } from '../../services/userService';

const emptyForm = {
  full_name: '',
  email: '',
  year_of_study: '',
  bio: '',
};

export default function Profile() {
  const { currentUser, refreshCurrentUser } = useAuth();
  const [profile, setProfile] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState({ type: 'info', message: '' });

  useEffect(() => {
    const load = async () => {
      try {
        const user = currentUser || (await refreshCurrentUser());
        if (!user) return;
        setProfile(user);
        setForm({
          full_name: user.full_name || '',
          email: user.email || '',
          year_of_study: user.year_of_study ?? '',
          bio: user.bio || '',
        });
      } catch {
        setStatus({ type: 'error', message: 'Unable to load your profile right now.' });
      }
    };

    load();
  }, [currentUser, refreshCurrentUser]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setStatus({ type: 'info', message: 'Saving your changes…' });

    try {
      const payload = {
        full_name: form.full_name.trim(),
        email: form.email.trim() || null,
        year_of_study: form.year_of_study === '' ? null : Number(form.year_of_study),
        bio: form.bio.trim() || null,
      };

      const saved = await updateCurrentUser(payload);
      await refreshCurrentUser();
      setProfile(saved);
      setStatus({ type: 'success', message: 'Profile updated successfully.' });
    } catch (error) {
      setStatus({ type: 'error', message: error?.response?.data?.detail || 'Your profile could not be saved.' });
    } finally {
      setSaving(false);
    }
  };

  if (!profile) {
    return (
      <section className="cc-page">
        <div className="cc-auth-loading" aria-live="polite" aria-busy="true">
          <div className="cc-spinner" />
          <span>Loading your profile…</span>
        </div>
      </section>
    );
  }

  return (
    <section className="cc-page cc-page-profile">
      <div className="cc-panel-header cc-panel-header-page">
        <div>
          <p className="cc-page-kicker">Your profile</p>
          <h1>{profile.full_name}</h1>
        </div>
      </div>

      <div className="cc-profile-shell">
        <div className="cc-panel cc-profile-card">
          <div className="cc-profile-card-header">
            <div className="cc-avatar-large">
              {profile.profile_image_url ? <img src={profile.profile_image_url} alt={profile.full_name} /> : profile.full_name?.[0]?.toUpperCase() || '?'}
            </div>
            <div className="cc-profile-meta">
              <strong>{profile.full_name}</strong>
              <span>{profile.email || 'No email on file'}</span>
              <span>{profile.college?.name || 'College not linked yet'}</span>
            </div>
          </div>

          <div className="cc-profile-stat-row">
            <div className="cc-profile-stat">
              <strong>Department</strong>
              <span>{profile.department?.name || 'Not set'}</span>
            </div>
            <div className="cc-profile-stat">
              <strong>Year</strong>
              <span>{profile.year_of_study || 'Not set'}</span>
            </div>
            <div className="cc-profile-stat">
              <strong>Verification</strong>
              <span>{profile.verification_status || 'Pending'}</span>
            </div>
          </div>
        </div>

        <form className="cc-panel cc-profile-card" onSubmit={handleSubmit}>
          <div className="cc-profile-card-header">
            <h2>Profile details</h2>
            {status.message && <span className={`cc-status-pill ${status.type}`}>{status.message}</span>}
          </div>

          <div className="cc-form-grid">
            <div className="cc-field">
              <label htmlFor="full_name">Full name</label>
              <input id="full_name" className="cc-input" name="full_name" value={form.full_name} onChange={handleChange} />
            </div>
            <div className="cc-field">
              <label htmlFor="email">Email</label>
              <input id="email" className="cc-input" name="email" type="email" value={form.email} onChange={handleChange} />
            </div>
            <div className="cc-field">
              <label htmlFor="year_of_study">Year of study</label>
              <select id="year_of_study" className="cc-select" name="year_of_study" value={form.year_of_study} onChange={handleChange}>
                <option value="">Select a year</option>
                {[1, 2, 3, 4, 5, 6, 7, 8].map((year) => (
                  <option key={year} value={year}>Year {year}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="cc-field">
            <label htmlFor="bio">Bio</label>
            <textarea id="bio" className="cc-textarea" name="bio" value={form.bio} onChange={handleChange} placeholder="Tell other students a bit about yourself." />
          </div>

          <div className="cc-form-actions">
            <button type="submit" className="cc-dash-btn-primary" disabled={saving}>
              {saving ? 'Saving…' : 'Save profile'}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
