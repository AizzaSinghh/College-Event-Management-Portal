import { useState } from "react";
import { Link } from "react-router-dom";

export default function ForgotPasswordPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <main className="auth-section">
      <div className="auth-card">
        <span className="section-label">Account Recovery</span>
        <h1 className="auth-heading">forgot your password?</h1>
        <p className="auth-sub">
          Password reset emails are unavailable in this local demo.
        </p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="recovery-email">College Email</label>
            <input
              type="email"
              id="recovery-email"
              name="email"
              autoComplete="email"
              placeholder="you@college.edu"
              onChange={() => setSubmitted(false)}
              required
            />
          </div>

          <button type="submit" className="btn-pill auth-submit">
            <svg
              className="btn-star"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 16.8l-6.2 4.5 2.4-7.4L2 9.4h7.6z" />
            </svg>
            Send Reset Link
          </button>

          {submitted && (
            <p className="form-status info" role="status">
              No reset link was sent. If you need to keep testing, sign up with
              a different test email.
            </p>
          )}
        </form>

        <p className="auth-footer-text">
          Remembered your password?{" "}
          <Link to="/signin" className="inline-link">Sign In</Link>
        </p>
      </div>
    </main>
  );
}