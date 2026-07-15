function FormActions({ onReset }) {
  return (
    <div className="form-actions">
      <button
        type="button"
        className="form-actions__btn form-actions__btn--secondary"
        onClick={onReset}
      >
        Reset
      </button>
      <button type="submit" className="form-actions__btn form-actions__btn--primary">
        Save
      </button>
    </div>
  );
}

export default FormActions;
