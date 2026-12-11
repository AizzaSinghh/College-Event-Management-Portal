import { useEffect, useRef, useState } from "react";

const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
let googleScriptPromise;

function loadGoogleIdentity() {
  if (window.google?.accounts?.oauth2) return Promise.resolve();

  if (!googleScriptPromise) {
    googleScriptPromise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "https://accounts.google.com/gsi/client";
      script.async = true;
      script.onload = resolve;
      script.onerror = () => {
        script.remove();
        googleScriptPromise = undefined;
        reject(new Error("Could not load Google sign-in. Reload and try again."));
      };
      document.head.append(script);
    });
  }

  return googleScriptPromise;
}

export default function GoogleAuthButton({ isSignup, onGoogleProfile, onError }) {
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const pending = useRef(false);

  useEffect(() => {
    if (!clientId) return;

    let active = true;

    loadGoogleIdentity().then(
      () => {
        if (active) setReady(true);
      },
      (error) => {
        if (active) onError(error.message);
      },
    );

    return () => {
      active = false;
    };
  }, [onError]);

  function handleClick() {
    if (!ready || pending.current) return;

    pending.current = true;
    setBusy(true);
    onError("");

    function finish() {
      pending.current = false;
      setBusy(false);
    }

    try {
      const client = window.google.accounts.oauth2.initTokenClient({
        client_id: clientId,
        scope: "openid email profile",
        callback: async (result) => {
          try {
            if (result.error || !result.access_token) {
              throw new Error("Google sign-in was cancelled or could not be completed.");
            }

            const response = await fetch("https://openidconnect.googleapis.com/v1/userinfo", {
              headers: { Authorization: `Bearer ${result.access_token}` },
            });

            if (!response.ok) {
              throw new Error("Could not read your Google profile.");
            }

            const profile = await response.json();

            if (!profile.sub || !profile.email || profile.email_verified !== true) {
              throw new Error("Use a Google account with a verified email address.");
            }

            onGoogleProfile(profile);
          } catch (error) {
            onError(error.message);
          } finally {
            finish();
          }
        },
        error_callback: () => {
          onError("The Google popup was closed or blocked. Try again.");
          finish();
        },
      });

      client.requestAccessToken({ prompt: "select_account" });
    } catch {
      onError("Could not open Google sign-in.");
      finish();
    }
  }

  if (!clientId) return null;

  return (
   <div className="google-signin" style={{ marginTop: "16px" }}>
      <button
        type="button"
        className="btn-pill"
        disabled={!ready || busy}
        onClick={handleClick}
      >
        {busy
          ? "Connecting to Google…"
          : isSignup ? "Sign up with Google" : "Sign in with Google"}
      </button>
    </div>
  );
}