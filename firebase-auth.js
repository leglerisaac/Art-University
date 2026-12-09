"use strict";
// Firebase Authentication only. No database or file uploads in this phase.
(() => {
  const config = window.ART_UNIVERSITY_FIREBASE_CONFIG;
  let auth, sdk, provider, busy = false, ready = false;
  let session = { status: "loading", user: null, busy: false, message: "" };
  const emit = patch => {
    session = {...session, ...patch};
    window.dispatchEvent(new CustomEvent("academy:auth", {detail: session}));
  };
  const messageFor = error => ({
    "auth/popup-blocked": "Your browser blocked the sign-in window. Allow pop-ups for this site and try again.",
    "auth/popup-closed-by-user": "Sign-in was canceled. You can try again.",
    "auth/cancelled-popup-request": "Sign-in was canceled. You can try again.",
    "auth/unauthorized-domain": "This website must be added to Firebase Authentication's authorized domains.",
    "auth/operation-not-allowed": "Enable Google as a sign-in provider in the Firebase Console.",
    "auth/network-request-failed": "Could not reach Firebase. Check your connection and try again.",
    "auth/invalid-api-key": "The Firebase web configuration is invalid. Check the API key.",
    "auth/account-exists-with-different-credential": "This email is already registered with another sign-in provider.",
    "auth/web-storage-unsupported": "Your browser has disabled the storage needed for sign-in."
  }[error?.code] || "Authentication could not be completed. Please try again.");
  document.addEventListener("click", async event => {
    const button = event.target.closest("[data-auth-action]");
    if (!button || busy || !ready) return;
    const action = button.dataset.authAction;
    if (!["signin","signout"].includes(action)) return;
    busy = true;
    emit({busy: true, message: ""});
    try {
      if (action === "signin") {
        await sdk.signInWithPopup(auth, provider);
      } else {
        await sdk.signOut(auth);
      }
    } catch (error) {
      emit({message: messageFor(error)});
    } finally {
      busy = false;
      emit({busy: false});
    }
  });
  async function init() {
    if (!config || !["apiKey","authDomain","projectId","appId"].every(key =>
      typeof config[key] === "string" && config[key].trim() && !config[key].includes("..."))) {
      emit({status:"setup", message:"Google sign-in will become available once the Firebase web app is configured."});
      return;
    }
    try {
      const [appSdk, authSdk] = await Promise.all([
        import("https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js"),
        import("https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js")
      ]);
      sdk = authSdk;
      const app = appSdk.initializeApp(config);
      auth = sdk.getAuth(app);
      provider = new sdk.GoogleAuthProvider();
      provider.setCustomParameters({prompt:"select_account"});
      sdk.onAuthStateChanged(auth, user => {
        ready = true;
        emit({
          status: user ? "signed-in" : "signed-out",
          user: user ? {uid:user.uid, displayName:user.displayName || "", email:user.email || "", projectId:config.projectId} : null,
          message:""
        });
      }, error => {
        ready = false;
        emit({status:"error", user:null, message:messageFor(error)});
      });
    } catch (error) {
      emit({status:"error", user:null, message:"Firebase could not initialize. Check the web configuration and network connection."});
    }
  }
  init();
})();
