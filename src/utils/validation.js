const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateSettings(settings) {
  const errors = {};

  if (!settings.displayName.trim()) {
    errors.displayName = 'Display name is required.';
  }

  if (!settings.email.trim()) {
    errors.email = 'Email is required.';
  } else if (!EMAIL_PATTERN.test(settings.email)) {
    errors.email = 'Please enter a valid email address.';
  }

  return errors;
}

export function hasValidationErrors(errors) {
  return Object.keys(errors).length > 0;
}
