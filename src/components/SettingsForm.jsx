import { useState } from 'react';
import './SettingsForm.css';

const INITIAL_SETTINGS = {
  displayName: '',
  email: '',
  theme: 'light',
  language: 'en',
  notifications: true,
};

function SettingsForm() {
  const [settings, setSettings] = useState(INITIAL_SETTINGS);
  const [savedMessage, setSavedMessage] = useState('');

  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    setSettings((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    setSavedMessage('');
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSavedMessage('Settings saved successfully.');
  }

  function handleReset() {
    setSettings(INITIAL_SETTINGS);
    setSavedMessage('');
  }

  return (
    <section className="settings">
      <header className="settings__header">
        <h1>Settings</h1>
        <p>Manage your account preferences.</p>
      </header>

      <form className="settings__form" onSubmit={handleSubmit}>
        <fieldset className="settings__group">
          <legend>Profile</legend>

          <label className="settings__field" htmlFor="displayName">
            Display name
            <input
              id="displayName"
              name="displayName"
              type="text"
              value={settings.displayName}
              onChange={handleChange}
              placeholder="Enter your name"
            />
          </label>

          <label className="settings__field" htmlFor="email">
            Email
            <input
              id="email"
              name="email"
              type="email"
              value={settings.email}
              onChange={handleChange}
              placeholder="you@example.com"
            />
          </label>
        </fieldset>

        <fieldset className="settings__group">
          <legend>Preferences</legend>

          <label className="settings__field" htmlFor="theme">
            Theme
            <select
              id="theme"
              name="theme"
              value={settings.theme}
              onChange={handleChange}
            >
              <option value="light">Light</option>
              <option value="dark">Dark</option>
              <option value="system">System</option>
            </select>
          </label>

          <label className="settings__field" htmlFor="language">
            Language
            <select
              id="language"
              name="language"
              value={settings.language}
              onChange={handleChange}
            >
              <option value="en">English</option>
              <option value="es">Spanish</option>
              <option value="fr">French</option>
            </select>
          </label>

          <label className="settings__checkbox" htmlFor="notifications">
            <input
              id="notifications"
              name="notifications"
              type="checkbox"
              checked={settings.notifications}
              onChange={handleChange}
            />
            Enable email notifications
          </label>
        </fieldset>

        <div className="settings__actions">
          <button type="button" className="settings__btn settings__btn--secondary" onClick={handleReset}>
            Reset
          </button>
          <button type="submit" className="settings__btn settings__btn--primary">
            Save changes
          </button>
        </div>

        {savedMessage && (
          <p className="settings__message" role="status">
            {savedMessage}
          </p>
        )}
      </form>
    </section>
  );
}

export default SettingsForm;
