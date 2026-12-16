// Firebase: Google sign-in, cloud progress and leaderboard (GitHub Pages version).
import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js';
import { getAuth, GoogleAuthProvider, signInWithPopup, signInWithRedirect, signOut, onAuthStateChanged } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js';
import { getFirestore, doc, getDoc, setDoc, deleteDoc, collection, query, orderBy, limit, onSnapshot } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js';

const firebaseConfig = {
  apiKey: "AIzaSyDRF3fat_zGWpEX_uoiEDTujCmsPPYB8h8",
  authDomain: "readlisten-32d38.firebaseapp.com",
  projectId: "readlisten-32d38",
  storageBucket: "readlisten-32d38.firebasestorage.app",
  messagingSenderId: "1076967139339",
  appId: "1:1076967139339:web:a18361c9a85e096f0b7f0e"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const fs = getFirestore(app);

// Small adapter with the same shape the app already uses for its database.
const db = {
  doc: path => {
    const r = doc(fs, path);
    return {
      get: async () => { const s = await getDoc(r); return { exists: s.exists(), data: () => s.data() }; },
      set: v => setDoc(r, v),
      delete: () => deleteDoc(r)
    };
  },
  collection: path => ({
    orderBy: (field, dir) => ({
      limit: n => ({
        onSnapshot: (ok, bad) => onSnapshot(query(collection(fs, path), orderBy(field, dir), limit(n)),
          s => ok({ metadata: s.metadata, docs: s.docs.map(d => ({ id: d.id, exists: true, data: () => d.data() })) }), bad)
      })
    })
  })
};

const FB = window.FB = {
  db, user: null,
  async signIn() {
    const p = new GoogleAuthProvider();
    p.setCustomParameters({ prompt: 'select_account' });
    try { await signInWithPopup(auth, p); }
    catch (e) {
      if (e && (e.code === 'auth/popup-blocked' || e.code === 'auth/operation-not-supported-in-this-environment')) return signInWithRedirect(auth, p);
      throw e;
    }
  },
  signOut: () => signOut(auth)
};
onAuthStateChanged(auth, u => {
  FB.user = u ? { uid: u.uid, name: u.displayName || '', email: u.email || '' } : null;
  window.dispatchEvent(new Event('fbauth'));
});
