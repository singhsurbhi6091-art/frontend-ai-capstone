function SuccessAlert({ message }) {
  if (!message) {
    return null;
  }

  return (
    <p className="success-alert" role="status" aria-live="polite">
      {message}
    </p>
  );
}

export default SuccessAlert;
