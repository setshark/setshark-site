// SetShark shared Firebase setup for setshark.app (no build step: ES modules from gstatic).
// Firebase web config isn't secret; access is controlled by Firestore rules.
export const FB = 'https://www.gstatic.com/firebasejs/11.10.0';

import { initializeApp, getApps, getApp } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js';
import { getAuth, onAuthStateChanged } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js';

export const firebaseConfig = {
  apiKey: 'AIzaSyB7PYzNW1opjbjbysp63AbkjW_bjiQzKJQ',
  authDomain: 'setshark-7c145.firebaseapp.com',
  projectId: 'setshark-7c145',
  storageBucket: 'setshark-7c145.firebasestorage.app',
  messagingSenderId: '788779450444',
  appId: '1:788779450444:web:c25a20890089cdef34b4e9',
  measurementId: 'G-TC5J622N6D'
};

export const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
export const auth = getAuth(app);

// Same-site paths only: "/x", never "//host", "/\host" or a full URL.
export function safeNext(raw, fallback = '/account') {
  if (typeof raw !== 'string' || !raw) return fallback;
  if (!raw.startsWith('/') || raw.startsWith('//') || raw.startsWith('/\\')) return fallback;
  if (/[\u0000-\u001f]/.test(raw)) return fallback;
  try {
    const u = new URL(raw, location.origin);
    if (u.origin !== location.origin) return fallback;
    return u.pathname + u.search + u.hash;
  } catch { return fallback; }
}

export function signinHref(next = location.pathname + location.search) {
  return '/signin?next=' + encodeURIComponent(safeNext(next, '/account'));
}

// Header: every <a data-acct> shows "Sign in" or the signed-in email.
function paintHeader(user) {
  document.querySelectorAll('a[data-acct]').forEach(a => {
    if (user) {
      a.textContent = user.email || 'Account';
      a.href = '/account';
      a.title = 'Your account';
    } else {
      a.textContent = 'Sign in';
      a.href = location.pathname === '/signin' || location.pathname === '/signin.html'
        ? '/signin' : signinHref();
      a.removeAttribute('title');
    }
  });
}

// Resolves once Firebase has restored (or not) the saved session.
export const ready = new Promise(res => {
  let first = true;
  onAuthStateChanged(auth, user => {
    paintHeader(user);
    if (first) { first = false; res(user); }
  });
});

export function onUser(cb) { return onAuthStateChanged(auth, cb); }

export const providerLabel = id => ({
  'google.com': 'Google',
  'password': 'Email and password'
})[id] || id;

export function friendlyError(e) {
  const code = (e && e.code) || '';
  const map = {
    'auth/invalid-credential': 'That email and password don’t match. Try again or reset your password.',
    'auth/wrong-password': 'That email and password don’t match. Try again or reset your password.',
    'auth/user-not-found': 'That email and password don’t match. Try again or reset your password.',
    'auth/invalid-email': 'That email address doesn’t look right.',
    'auth/email-already-in-use': 'There’s already an account with that email. Sign in instead.',
    'auth/weak-password': 'Use at least 8 characters for your password.',
    'auth/missing-password': 'Enter your password.',
    'auth/too-many-requests': 'Too many tries. Wait a minute and try again.',
    'auth/network-request-failed': 'Couldn’t reach the server. Check your connection and try again.',
    'auth/popup-blocked': 'Your browser blocked the Google window. Allow pop-ups for setshark.app and try again.',
    'auth/popup-closed-by-user': 'The Google window was closed before signing in.',
    'auth/cancelled-popup-request': 'The Google window was closed before signing in.',
    'auth/account-exists-with-different-credential': 'This email already has an account with a different sign-in method. Sign in that way first.',
    'auth/requires-recent-login': 'For your security, sign in again to do this.',
    'auth/expired-action-code': 'This link has expired. Request a new one.',
    'auth/invalid-action-code': 'This link is no longer valid. It may have been used already.',
    'auth/user-disabled': 'This account has been disabled. Email hello@setshark.app for help.',
    'auth/operation-not-allowed': 'This sign-in method isn’t turned on yet.',
    'auth/unauthorized-domain': 'Sign-in isn’t set up for this address yet.'
  };
  if (map[code]) return map[code];
  if (code === 'permission-denied' || code === 'functions/permission-denied') return 'You don’t have access to that.';
  if (code === 'unavailable' || code === 'functions/unavailable') return 'The server is busy. Try again in a moment.';
  return (e && e.message) ? e.message.replace(/^Firebase:\s*/, '').replace(/\s*\(.*\)\.?$/, '') : 'Something went wrong. Try again.';
}

// Footer year
document.querySelectorAll('[data-year]').forEach(n => { n.textContent = new Date().getFullYear(); });
