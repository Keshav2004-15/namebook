import { useState } from 'react';
import { clean, lettersOnly } from './validate';

export default function NameForm({ initial = '', label, onSave, onCancel }) {
  const [value, setValue] = useState(initial);

  function handleSubmit(e) {
    e.preventDefault();
    const name = clean(value);
    if (!name) return;
    onSave(name);
    setValue('');
  }

  return (
    <form className={onCancel ? 'name-form edit-form' : 'name-form'} onSubmit={handleSubmit}>
      <label className="visually-hidden" htmlFor={onCancel ? 'edit-name' : 'new-name'}>Name</label>
      <input
        id={onCancel ? 'edit-name' : 'new-name'}
        placeholder="Type a name…"
        value={value}
        maxLength={50}
        onChange={(e) => setValue(lettersOnly(e.target.value))}
      />
      <button className="button button-primary" disabled={!clean(value)}>{label}<span aria-hidden="true">↗</span></button>
      {onCancel && <button className="button button-quiet cancel-button" type="button" onClick={onCancel}>Cancel</button>}
    </form>
  );
}
