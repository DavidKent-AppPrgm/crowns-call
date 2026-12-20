# Test mode (free, runs on your PC)

Test mode lets you try sign-up, log-in, the account page, the email list and the
launcher hand-off without a real Firebase project. It uses Google's free
Firebase Emulator Suite. Nothing leaves your PC, and nothing costs money.

## One-time setup (Windows)

1. Install **Node.js 22 or newer** (LTS) from https://nodejs.org
2. Install **Java 25 or newer** from https://adoptium.net (Temurin 25, "JRE" or "JDK", .msi installer).
   During install, turn on "Set JAVA_HOME" and "Add to PATH".
3. Restart your PC (or at least close and reopen any terminals).

## Every time

1. Double-click `test-mode.bat` in this folder.
   The first run downloads the emulators (a minute or two).
2. When the window says **All emulators ready**, open http://localhost:5000
3. Use the site as a player would. A gold bar at the top says you're in test mode.
4. See test accounts and data at http://localhost:4000 (Authentication and Firestore tabs).
   Confirmation and reset emails aren't sent; they show up there instead.
5. To stop, click the window and press **Ctrl+C**, then **Y**. Test accounts are saved to
   `.emulator-data` for next time. (Closing the window with X skips the save.)

## How it switches

`js/account.js` uses test mode whenever the page address is `localhost` or `127.0.0.1`.
The live site (crownscallgames.com) never uses it. When you're ready for a beta, follow the setup
guide to make the real Firebase project and fill in `js/firebase-config.js`.
Test mode keeps working on your PC after that, so you can test without touching real players.

## Launcher testing

The launcher can test against the same emulator: open
`http://localhost:5000/login.html?launcher_port=<port>&state=<random>` instead of the live site.
Token refresh in test mode goes to `http://127.0.0.1:9099/securetoken.googleapis.com/v1/token?key=demo-key`.
