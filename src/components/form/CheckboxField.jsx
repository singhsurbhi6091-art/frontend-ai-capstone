function CheckboxField({ id, name, label, checked, onChange }) {
  return (
    <div className="form-field form-field--checkbox">
      <input
        id={id}
        name={name}
        type="checkbox"
        className="form-field__checkbox"
        checked={checked}
        onChange={onChange}
      />
      <label className="form-field__checkbox-label" htmlFor={id}>
        {label}
      </label>
    </div>
  );
}

export default CheckboxField;
