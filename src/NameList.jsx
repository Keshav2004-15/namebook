import { useEffect, useState } from 'react';
import {
  addDoc, collection, deleteDoc, doc, onSnapshot,
  orderBy, query, serverTimestamp, updateDoc,
} from 'firebase/firestore';
import { db } from './firebase';
import NameForm from './NameForm.jsx';

export default function NameList({ uid }) {
  const [names, setNames] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');
  const ref = collection(db, 'users', uid, 'names');

  const report = () => setError('Something went wrong. Check your connection and Firestore rules.');
  const run = (promise) => { setError(''); promise.catch(report); };

  useEffect(() => onSnapshot(
    query(collection(db, 'users', uid, 'names'), orderBy('createdAt', 'desc')),
    (snap) => setNames(snap.docs.map((d) => ({ id: d.id, ...d.data() }))),
    report,
  ), [uid]);

  const create = (name) => run(addDoc(ref, { name, createdAt: serverTimestamp() }));
  const update = (id, name) => { setEditingId(null); run(updateDoc(doc(ref, id), { name })); };
  const remove = (id, name) => {
    if (window.confirm(`Delete ${name}?`)) run(deleteDoc(doc(ref, id)));
  };

  return (
    <>
      <div className="add-card" id="add-name">
        <div className="add-card-icon" aria-hidden="true">✳</div>
        <div className="add-card-copy"><span className="add-label">ADD TO YOUR COLLECTION</span><strong>One to remember?</strong><span>Type a name you’d like to keep.</span></div>
        <NameForm label="Save name" onSave={create} />
      </div>
      {error && <p className="error-message" role="alert">{error}</p>}

      <div className="list-toolbar">
        <span>YOUR SAVED NAMES</span>
        <span className="count-pill">{names === null ? '…' : `${names.length} ${names.length === 1 ? 'name' : 'names'}`}</span>
      </div>

      {names === null ? (
        <div className="loading-card"><span className="loading-dot" /> Loading your collection…</div>
      ) : names.length === 0 ? (
        <div className="empty-state"><span className="empty-spark" aria-hidden="true">✳</span><strong>Your collection starts here.</strong><p>Save a name above and it’ll find a home on this list.</p></div>
      ) : (
        <ul className="name-list">
          {names.map(({ id, name }, index) => (
            <li className="name-row" key={id}>
              <span className={`name-index index-${index % 4}`} aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              {editingId === id ? (
                <NameForm initial={name} label="Update" onSave={(nextName) => update(id, nextName)} onCancel={() => setEditingId(null)} />
              ) : (
                <>
                  <span className="name-value">{name}</span>
                  <div className="row-actions">
                    <button className="icon-button" aria-label={`Edit ${name}`} onClick={() => setEditingId(id)}>Edit</button>
                    <button className="icon-button delete-button" aria-label={`Delete ${name}`} onClick={() => remove(id, name)}>Delete</button>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
