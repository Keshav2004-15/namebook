import { useEffect, useState } from 'react';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from './firebase';
import Login from './Login.jsx';
import NameList from './NameList.jsx';

export default function App() {
  const [user, setUser] = useState(undefined);

  useEffect(() => onAuthStateChanged(auth, setUser), []);

  if (user === undefined) {
    return <main className="loading-screen"><span className="brand-mark">n.</span><p>Getting your namebook ready…</p></main>;
  }
  if (!user) return <Login />;

  const displayName = user.displayName || user.email?.split('@')[0] || 'there';
  const firstName = displayName.split(' ')[0];

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Namebook home">
          <span className="brand-mark">n.</span><span>namebook</span>
        </a>
        <div className="account-area">
          <div className="account-avatar" aria-hidden="true">{displayName.charAt(0).toUpperCase()}</div>
          <div className="account-copy"><span className="account-label">SIGNED IN AS</span><strong>{displayName}</strong></div>
          <button className="button button-quiet logout-button" onClick={() => signOut(auth)}>Log out <span aria-hidden="true">↗</span></button>
        </div>
      </header>

      <main id="top" className="dashboard">
        <section className="collection-section" aria-label="Your name collection">
          <div className="section-heading">
            <div><span className="eyebrow section-eyebrow">THE COLLECTION</span><h2>Your names</h2></div>
            <div className="collection-note"><span className="note-star">✳</span> A growing list of lovely things</div>
          </div>
          <NameList key={user.uid} uid={user.uid} />
        </section>
        <footer className="page-footer"><span>Made for the names that stay with you.</span><span>NAMEBOOK <b>·</b> 01</span></footer>
      </main>
    </div>
  );
}
