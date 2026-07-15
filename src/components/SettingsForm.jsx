import { useState } from 'react';
import { DEFAULT_SETTINGS } from '../constants/defaultSettings.js';
import { hasValidationErrors, validateSettings } from '../utils/validation.js';
import TextField from './form/TextField.jsx';
import SelectField from './form/SelectField.jsx';
import CheckboxField from './form/CheckboxField.jsx';
import FormActions from './form/FormActions.jsx';
import SuccessAlert from './form/SuccessAlert.jsx';
import './SettingsForm.css';

const THEME_OPTIONS = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
];

const LANGUAGE_OPTIONS = [
  { value: 'en', label: 'English' },
  { value: 'es', label: 'Spanish' },
  { value: 'fr', label: 'French' },
];

function SettingsForm() {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');
  const [touched, setTouched] = useState({});

  function handleChange(event) {
    const { name, value, type, checked } = event.target;

    setSettings((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    setSuccessMessage('');

    if (touched[name]) {
      const nextSettings = {
        ...settings,
        [name]: type === 'checkbox' ? checked : value,
      };
      setErrors(validateSettings(nextSettings));
    }
  }

  function handleBlur(event) {
    const { name } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors(validateSettings(settings));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const validationErrors = validateSettings(settings);
    setErrors(validationErrors);
    setTouched({ displayName: true, email: true });

    if (hasValidationErrors(validationErrors)) {
      setSuccessMessage('');
      return;
    }

    setSuccessMessage('Settings saved successfully.');
  }

  function handleReset() {
    setSettings(DEFAULT_SETTINGS);
    setErrors({});
    setTouched({});
    setSuccessMessage('');
  }

  return (
    <section className="settings" aria-labelledby="settings-heading">
      <header className="settings__header">
        <h1 id="settings-heading">Settings</h1>
        <p>Manage your account preferences.</p>
      </header>

      <form className="settings__form" onSubmit={handleSubmit} noValidate>
        <fieldset className="settings__group">
          <legend>Profile</legend>

          <TextField
            id="displayName"
            name="displayName"
            label="Display name"
            value={settings.displayName}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Enter your name"
            error={touched.displayName ? errors.displayName : ''}
            required
          />

          <TextField
            id="email"
            name="email"
            label="Email"
            type="email"
            value={settings.email}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="you@example.com"
            error={touched.email ? errors.email : ''}
            required
          />
        </fieldset>

        <fieldset className="settings__group">
          <legend>Preferences</legend>

          <SelectField
            id="theme"
            name="theme"
            label="Theme"
            value={settings.theme}
            onChange={handleChange}
            options={THEME_OPTIONS}
          />

          <SelectField
            id="language"
            name="language"
            label="Language"
            value={settings.language}
            onChange={handleChange}
            options={LANGUAGE_OPTIONS}
          />

          <CheckboxField
            id="notifications"
            name="notifications"
            label="Enable email notifications"
            checked={settings.notifications}
            onChange={handleChange}
          />
        </fieldset>

        <FormActions onReset={handleReset} />
        <SuccessAlert message={successMessage} />
      </form>
    </section>
  );
}

export default SettingsForm;
