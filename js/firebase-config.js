// Crown's Call: Firebase web config.
//
// Paste the values from Firebase console > Project settings > Your apps > Web app.
// These values are NOT secrets. Every Firebase website ships them to the browser.
// What keeps accounts safe is Firebase Authentication itself plus the
// Firestore security rules in firebase/firestore.rules.
export const firebaseConfig = {
  apiKey: "AIzaSyA_uJqdE3ff9H8uyAw2XBJhb48ZrPYFclE",
  authDomain: "crowns-call-db.firebaseapp.com",
  projectId: "crowns-call-db",
  appId: "1:503980328147:web:0b041791e8aa4454f60026",
};

export const configured = !firebaseConfig.apiKey.startsWith("PASTE");
