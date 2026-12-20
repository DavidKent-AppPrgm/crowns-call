// Crown's Call: Firebase web config.
//
// Paste the values from Firebase console > Project settings > Your apps > Web app.
// These values are NOT secrets. Every Firebase website ships them to the browser.
// What keeps accounts safe is Firebase Authentication itself plus the
// Firestore security rules in firebase/firestore.rules.
export const firebaseConfig = {
  apiKey: "PASTE_API_KEY",
  authDomain: "PASTE_PROJECT_ID.firebaseapp.com",
  projectId: "PASTE_PROJECT_ID",
  appId: "PASTE_APP_ID",
};

export const configured = !firebaseConfig.apiKey.startsWith("PASTE");
