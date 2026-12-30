import { useState } from 'react';
import { signInWithPopup } from 'firebase/auth';
import { auth, googleProvider } from './firebase';

export default function Login() {
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function handleLogin() {
    setError('');
    setBusy(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (e) {
      setError(e.code === 'auth/popup-closed-by-user'
        ? 'Sign-in was cancelled. You can try again whenever you’re ready.'
        : `Sign-in failed (${e.code}).`);
      setBusy(false);
    }
  }

  return (
    <div className="login-shell">
      <header className="topbar login-topbar">
        <a className="brand" href="#top" aria-label="Namebook home"><span className="brand-mark">n.</span><span>namebook</span></a>
      </header>
      <main id="top" className="login-main">
        <section className="login-card">
          <div className="login-content">
            <h1>Names worth<br /><em>remembering.</em></h1>
            <p className="login-description">Save the names you love in one simple, personal place. They’ll be right here when you need them.</p>
            <button className="button google-button" onClick={handleLogin} disabled={busy}>
              <span className="google-g" aria-hidden="true">G</span>{busy ? 'Opening Google…' : 'Continue with Google'}<span className="button-arrow" aria-hidden="true">↗</span>
            </button>
            {error && <p className="error-message" role="alert">{error}</p>}
            <p className="login-privacy"><span aria-hidden="true">⌁</span> Your collection is private to your account.</p>
          </div>
        </section>
        <footer className="page-footer login-footer"><span>Made for the names that stay with you.</span><span>NAMEBOOK <b>·</b> 01</span></footer>
      </main>
    </div>
  );
}
