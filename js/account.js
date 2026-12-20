// Crown's Call accounts: shared helpers for sign-up, log-in, account and
// the game launcher hand-off. One account works on the website and in the launcher.
import { firebaseConfig, configured as liveConfigured } from "./firebase-config.js";

const V = "13.5.1";
const CDN = `https://www.gstatic.com/firebasejs/${V}`;

// TEST MODE: when the site is opened from this PC (localhost), it talks to the
// free Firebase Emulator Suite started by test-mode.bat, never to a real
// Firebase project. Test accounts live only on this PC. See TEST-MODE.md.
export const testMode = ["localhost", "127.0.0.1"].includes(location.hostname);
const TEST_CONFIG = {
  apiKey: "demo-key",
  authDomain: "demo-crowns-call.firebaseapp.com",
  projectId: "demo-crowns-call",
  appId: "demo-app",
};

export const configured = testMode || liveConfigured;

let cache = null;

// Loads Firebase only once, and only when there is somewhere to connect.
export async function fb() {
  if (!configured) throw Object.assign(new Error("not-configured"), { code: "not-configured" });
  if (cache) return cache;
  const [app, auth, store] = await Promise.all([
    import(`${CDN}/firebase-app.js`),
    import(`${CDN}/firebase-auth.js`),
    import(`${CDN}/firebase-firestore.js`),
  ]);
  const instance = app.initializeApp(testMode ? TEST_CONFIG : firebaseConfig);
  const a = auth.getAuth(instance);
  const db = store.getFirestore(instance);
  if (testMode) {
    auth.connectAuthEmulator(a, "http://127.0.0.1:9099", { disableWarnings: true });
    store.connectFirestoreEmulator(db, "127.0.0.1", 8080);
  }
  cache = { a: auth, s: store, auth: a, db };
  return cache;
}

// A small banner so nobody mistakes test mode for the real thing.
if (testMode) {
  const show = () => {
    const bar = document.createElement("p");
    bar.className = "test-banner";
    bar.textContent = "Test mode: accounts and emails here are pretend and stay on this PC.";
    document.body.prepend(bar);
  };
  if (document.body) show();
  else addEventListener("DOMContentLoaded", show);
}

// ---- Launcher hand-off -------------------------------------------------
// The launcher opens  login.html?launcher_port=<port>&state=<random>
// in the player's browser and listens on http://127.0.0.1:<port>/callback.
// After sign-in this page POSTs the tokens back to that loopback address only.
export function launcherRequest() {
  const p = new URLSearchParams(location.search);
  const port = p.get("launcher_port");
  const state = p.get("state");
  if (!port || !/^\d{4,5}$/.test(port)) return null;
  const n = Number(port);
  if (n < 1024 || n > 65535) return null;
  if (!state || !/^[A-Za-z0-9_-]{16,128}$/.test(state)) return null;
  return { port: n, state };
}

// Keeps the launcher request when moving between log-in and sign-up.
export function carryQuery(href) {
  const l = launcherRequest();
  if (!l) return href;
  return `${href}?launcher_port=${l.port}&state=${encodeURIComponent(l.state)}`;
}

function post(url, fields) {
  const form = document.createElement("form");
  form.method = "POST";
  form.action = url;
  form.hidden = true;
  for (const [name, value] of Object.entries(fields)) {
    const input = document.createElement("input");
    input.type = "hidden";
    input.name = name;
    input.value = value;
    form.appendChild(input);
  }
  document.body.appendChild(form);
  form.submit();
}

// Where to go once someone is signed in.
export async function finishSignIn(user) {
  const l = launcherRequest();
  if (!l) {
    location.href = "account.html";
    return;
  }
  const idToken = await user.getIdToken(true);
  post(`http://127.0.0.1:${l.port}/callback`, {
    state: l.state,
    id_token: idToken,
    refresh_token: user.refreshToken,
    uid: user.uid,
  });
}

// ---- Profile -------------------------------------------------------------
export async function saveProfile(user, fields) {
  const { s, db } = await fb();
  const ref = s.doc(db, "users", user.uid);
  const snap = await s.getDoc(ref);
  const data = { ...fields, updatedAt: s.serverTimestamp() };
  if (!snap.exists()) data.createdAt = s.serverTimestamp();
  await s.setDoc(ref, data, { merge: true });
}

export async function loadProfile(user) {
  const { s, db } = await fb();
  const snap = await s.getDoc(s.doc(db, "users", user.uid));
  return snap.exists() ? snap.data() : {};
}

// ---- Email list (no account needed) ------------------------------------
export async function joinEmailList(email, source) {
  const { s, db } = await fb();
  const clean = email.trim().toLowerCase();
  try {
    await s.setDoc(s.doc(db, "subscribers", clean), {
      email: clean,
      source,
      createdAt: s.serverTimestamp(),
    });
  } catch (err) {
    // Already on the list: the rules refuse overwrites. Treat as success.
    if (err.code !== "permission-denied") throw err;
  }
}

// ---- Messages ------------------------------------------------------------
const MESSAGES = {
  "not-configured": "Accounts are not open yet. Check back soon.",
  "auth/invalid-email": "That email address doesn't look right.",
  "auth/missing-password": "Enter your password.",
  "auth/weak-password": "Use a password of at least 8 characters.",
  "auth/password-does-not-meet-requirements": "Use a password of at least 8 characters.",
  "auth/email-already-in-use": "There's already an account with that email. Try logging in.",
  "auth/invalid-credential": "That email and password don't match an account.",
  "auth/wrong-password": "That email and password don't match an account.",
  "auth/user-not-found": "That email and password don't match an account.",
  "auth/user-disabled": "This account has been turned off. Contact us for help.",
  "auth/too-many-requests": "Too many tries. Wait a few minutes, then try again.",
  "auth/popup-closed-by-user": "The Google window was closed before you finished.",
  "auth/popup-blocked": "Your browser blocked the Google window. Allow pop-ups for this site and try again.",
  "auth/account-exists-with-different-credential": "That email already has an account. Log in with your password instead.",
  "auth/network-request-failed": "Couldn't reach the server. Check your connection.",
  "auth/requires-recent-login": "For your safety, log out and log back in, then try again.",
  "auth/unauthorized-domain": "This web address isn't allowed to sign in yet.",
};

export function message(err) {
  return MESSAGES[err && err.code] || "Something went wrong. Please try again.";
}

export function show(el, text, kind = "error") {
  el.textContent = text;
  el.dataset.kind = kind;
  el.hidden = !text;
}
