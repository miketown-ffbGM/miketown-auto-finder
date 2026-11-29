import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js';
import { GoogleAuthProvider, getAuth, onAuthStateChanged, signInWithPopup, signOut } from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js';
import { collection, getDocsFromServer, getFirestore } from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js';

const config = {
  apiKey: 'AIzaSyCXvWdUOtgg43bo3zoNtjnHtbN_BZiNHBY',
  authDomain: 'miketown-auto-finder.firebaseapp.com',
  projectId: 'miketown-auto-finder',
  appId: '1:910898418079:web:86b0f1e57fc575c2fe2daa'
};
const app = initializeApp(config);
const auth = getAuth(app);
const database = getFirestore(app);
const button = document.querySelector('#watchlist-account');
const status = document.querySelector('#watchlist-status');
const saved = document.querySelector('#saved-listings');
let session = 0;

onAuthStateChanged(auth, async user => {
  const currentSession = ++session;
  button.textContent = user ? 'Sign out' : 'Sign in with Google';
  button.disabled = false;
  saved.replaceChildren();
  status.textContent = user ? 'Loading your private watchlist…' : 'Sign in to view your private watchlist.';
  if (!user) return;

  try {
    const records = await getDocsFromServer(collection(database, 'users', user.uid, 'watchlist'));
    if (session !== currentSession) return;
    status.textContent = records.empty ? 'No saved vehicles yet. Saving will be available once verified inventory is connected.' : 'Saved listing IDs';
    for (const record of records.docs) {
      const item = document.createElement('li');
      item.textContent = record.id;
      saved.append(item);
    }
  } catch (error) {
    if (session !== currentSession) return;
    status.textContent = error.code === 'permission-denied'
      ? 'Signed in. Watchlist access is locked until the Firestore rules are published.'
      : 'Signed in. The watchlist could not be loaded. Refresh to retry.';
  }
}, () => {
  status.textContent = 'Sign-in could not start. Refresh to retry.';
});

button.addEventListener('click', async () => {
  button.disabled = true;
  try {
    if (auth.currentUser) await signOut(auth);
    else await signInWithPopup(auth, new GoogleAuthProvider());
  } catch (error) {
    const messages = {
      'auth/popup-blocked': 'Allow pop-ups for this site and try again.',
      'auth/popup-closed-by-user': 'Sign-in was cancelled. Try again when ready.',
      'auth/operation-not-allowed': 'Google sign-in must be enabled in Firebase.',
      'auth/unauthorized-domain': 'This hostname must be authorized in Firebase.'
    };
    status.textContent = messages[error.code] ?? 'The account action could not finish. Please try again.';
  } finally {
    button.disabled = false;
  }
});
