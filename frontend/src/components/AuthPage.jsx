import { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { usePortal } from "../context/PortalContext.jsx";
import GoogleAuthButton from "./GoogleAuthButton.jsx";

const ACCOUNTS_KEY = "cp_accounts";
const CAPTCHA_CHARACTERS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function makeCaptcha() {
  return Array.from({ length: 6 }, () => {
    const index = Math.floor(Math.random() * CAPTCHA_CHARACTERS.length);
    return CAPTCHA_CHARACTERS[index];
  }).join("");
}

function readAccounts() {
  const accounts = JSON.parse(localStorage.getItem(ACCOUNTS_KEY) ?? "[]");

  if (!Array.isArray(accounts)) {
    throw new Error("The saved account data could not be read.");
  }

  return accounts;
}

function addAccount(accounts, account) {
  localStorage.setItem(ACCOUNTS_KEY, JSON.stringify([...accounts, account]));
}

export default function AuthPage({ isSignup = false }) {
  const [role, setRole] = useState("student");
  const [captcha, setCaptcha] = useState(makeCaptcha);
  const [error, setError] = useState("");
  const formRef = useRef(null);
  const { startSession } = usePortal();
  const navigate = useNavigate();

  function openDashboard(account) {
    startSession(account);
    navigate(`/dashboard-${account.role}`, { replace: true });
  }

  function handleSubmit(event) {
    event.preventDefault();
    setError("");

    const form = event.currentTarget;
    const fields = new FormData(form);

    if (fields.get("captcha").trim().toUpperCase() !== captcha) {
      setCaptcha(makeCaptcha());
      form.elements.namedItem("captcha").value = "";
      setError("Captcha does not match. Try the new code.");
      return;
    }

    const email = fields.get("email").trim().toLowerCase();
    const password = fields.get("password");

    try {
      const accounts = readAccounts();
      let account;

      if (isSignup) {
        const name = fields.get("fullname").trim();
        const orgName = role === "organizer" ? fields.get("orgname").trim() : "";

        if (!name) {
          setError("Enter your full name.");
          return;
        }

        if (role === "organizer" && !orgName) {
          setError("Enter your club or department name.");
          return;
        }

        if (password !== fields.get("confirm-password")) {
          setError("Passwords do not match.");
          return;
        }

        if (accounts.some((entry) => entry.email === email)) {
          setError("An account already exists for this email. Please sign in.");
          return;
        }

        account = { name, email, password, role, orgName, providers: ["password"] };
        addAccount(accounts, account);
      } else {
        account = accounts.find(
          (entry) =>
            entry.email === email &&
            entry.password === password &&
            entry.role === role,
        );

        if (!account) {
          setError("No matching local account. Check your role, email, and password.");
          return;
        }
      }

      openDashboard(account);
    } catch {
      setError("Could not access your local account data.");
    }
  }

  function handleGoogleProfile(profile) {
    const form = formRef.current;
    if (!form) return;

    setError("");

    try {
      const email = profile.email.trim().toLowerCase();
      const accounts = readAccounts();
      let account = accounts.find((entry) => entry.googleSub === profile.sub);

      if (account) {
        if (account.role !== role) {
          setError(`This Google account is registered as a ${account.role}. Choose that role.`);
          return;
        }
      } else {
        if (accounts.some((entry) => entry.email === email)) {
          setError("This email already has a local account. Use its existing sign-in method.");
          return;
        }

        if (!isSignup) {
          setError("No Google account is registered here. Use Sign Up first.");
          return;
        }

        const fields = new FormData(form);

        if (!fields.has("terms")) {
          setError("Accept the Terms & Conditions before signing up with Google.");
          return;
        }

        const orgName = role === "organizer" ? fields.get("orgname").trim() : "";

        if (role === "organizer" && !orgName) {
          setError("Enter your club or department name before signing up with Google.");
          return;
        }

        account = {
          name: profile.name || email,
          email,
          password: null,
          role,
          orgName,
          googleSub: profile.sub,
          providers: ["google"],
        };

        addAccount(accounts, account);
      }

      openDashboard(account);
    } catch {
      setError("Could not access your local account data.");
    }
  }

  return (
    <main className="auth-section">
      <div className="auth-card auth-card-wide">
        <span className="section-label">
          {isSignup ? "Get Started" : "Welcome Back"}
        </span>

        <h1 className="auth-heading">
          {isSignup ? "Create your account." : "Sign in to your account."}
        </h1>

        <p className="auth-sub">
          {isSignup
            ? "Tell us who you are, and we'll set things up accordingly."
            : "Let us know who you are so we can take you to the right place."}
        </p>

        <input
          type="radio"
          name="role"
          id="role-student"
          className="role-radio"
          checked={role === "student"}
          onChange={() => setRole("student")}
        />
        <input
          type="radio"
          name="role"
          id="role-organizer"
          className="role-radio"
          checked={role === "organizer"}
          onChange={() => setRole("organizer")}
        />

        <div className="role-picker">
          <label htmlFor="role-student" className="role-card">
            <span className="role-check">✓</span>
            <span className="role-icon">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M22 10L12 5 2 10l10 5 10-5z" />
                <path d="M6 12v5c0 1.5 3 3 6 3s6-1.5 6-3v-5" />
              </svg>
            </span>
            <span className="role-title">I'm a Student</span>
            <span className="role-desc">See your events, clubs and registrations</span>
          </label>

          <label htmlFor="role-organizer" className="role-card">
            <span className="role-check">✓</span>
            <span className="role-icon">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <rect x="3" y="4" width="18" height="16" rx="2" />
                <path d="M3 9h18M8 2v4M16 2v4" />
              </svg>
            </span>
            <span className="role-title">I'm an Organizer</span>
            <span className="role-desc">Manage your club's events and members</span>
          </label>
        </div>

        <form
          ref={formRef}
          id="campus-auth-form"
          className="auth-form"
          onSubmit={handleSubmit}
        >
          {isSignup && (
            <div className="form-group">
              <label htmlFor="fullname">Full Name</label>
              <input id="fullname" name="fullname" autoComplete="name" placeholder="Enter your full name" required />
            </div>
          )}

          <div className="form-group">
            <label htmlFor="email">College Email</label>
            <input id="email" name="email" type="email" autoComplete="email" placeholder="you@college.edu" required />
          </div>

          {isSignup && (
            <div className="form-group org-only">
              <label htmlFor="orgname">Club / Department Name</label>
              <input id="orgname" name="orgname" placeholder="e.g. Robotics Club" required={role === "organizer"} />
            </div>
          )}

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder={isSignup ? "Create a password" : "Enter your password"}
              autoComplete={isSignup ? "new-password" : "current-password"}
              minLength={isSignup ? 8 : undefined}
              required
            />

            {!isSignup && (
              <Link to="/forgot-password" className="inline-link forgot-link">
                Forgot password?
              </Link>
            )}
          </div>

          {isSignup && (
            <div className="form-group">
              <label htmlFor="confirm-password">Confirm Password</label>
              <input id="confirm-password" name="confirm-password" type="password" autoComplete="new-password" placeholder="Re-enter your password" minLength={8} required />
            </div>
          )}

          <div className="form-group">
            <label htmlFor="captcha">Security Check</label>
            <div className="captcha-box">
              <span className="captcha-text" id="captcha-text">{captcha}</span>
            </div>
            <input id="captcha" name="captcha" placeholder="Type the code above" autoComplete="off" required />
          </div>

          {isSignup && (
            <div className="form-checkbox">
              <input type="checkbox" id="terms" name="terms" required />
              <label htmlFor="terms">
                I agree to the{" "}
                <Link
                  to="/terms"
                  className="inline-link"
                  target="_blank"
                  rel="noopener"
                  aria-label="Terms & Conditions (opens in a new tab)"
                >
                  Terms &amp; Conditions
                </Link>
              </label>
            </div>
          )}

          {error && <p className="form-status error" role="alert">{error}</p>}
        </form>

        <div className="continue-buttons">
          {["student", "organizer"].map((option) => {
            const roleLabel = option === "student" ? "Student" : "Organizer";

            return (
              <button
                key={option}
                type="submit"
                form="campus-auth-form"
                className={`btn-pill continue-${option}`}
              >
                <svg className="btn-star" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 16.8l-6.2 4.5 2.4-7.4L2 9.4h7.6z" />
                </svg>
                {isSignup ? `Create ${roleLabel} Account` : `Sign In as ${roleLabel}`}
              </button>
            );
          })}
        </div>

        <GoogleAuthButton
          isSignup={isSignup}
          onGoogleProfile={handleGoogleProfile}
          onError={setError}
        />

        <p className="auth-footer-text">
          {isSignup ? "Already have an account? " : "Don't have an account? "}
          <Link to={isSignup ? "/signin" : "/signup"} className="inline-link">
            {isSignup ? "Sign In" : "Sign Up"}
          </Link>
        </p>
      </div>
    </main>
  );
}