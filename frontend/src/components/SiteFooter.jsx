import { useState } from "react";

const SUBSCRIBERS_KEY = "cp_subscribers";

function subscribeToNewsletter(email) {
  return new Promise((resolve, reject) => {
    window.setTimeout(() => {
      try {
        const subscribers = JSON.parse(
          localStorage.getItem(SUBSCRIBERS_KEY) ?? "[]",
        );

        if (subscribers.includes(email)) {
          reject(new Error("This email is already subscribed."));
          return;
        }

        localStorage.setItem(
          SUBSCRIBERS_KEY,
          JSON.stringify([...subscribers, email]),
        );

        resolve();
      } catch {
        reject(new Error("Could not save your subscription. Please try again."));
      }
    }, 800);
  });
}

export default function SiteFooter() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubscribe(event) {
    event.preventDefault();

    if (isSubmitting) return;

    const form = event.currentTarget;
    const email = String(new FormData(form).get("newsletter-email") ?? "")
      .trim()
      .toLowerCase();

    setIsSubmitting(true);

    try {
      await subscribeToNewsletter(email);
      form.reset();
      window.alert("You are subscribed to portal updates.");
    } catch (error) {
      window.alert(error.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-about">
          <a href="./" className="logo">
            campus<span>pulse</span>.
          </a>
          <p>
            CampusPulse is your college's one-stop portal for discovering events,
            joining clubs, and never missing a fest again. Built by students,
            for students.
          </p>

          <div className="footer-socials">
            <a href="#" aria-label="Instagram">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" />
              </svg>
            </a>
            <a href="#" aria-label="LinkedIn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
          </div>
        </div>

        <nav className="footer-links" aria-label="Footer navigation">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="./">Home</a></li>
            <li><a href="./events">Events</a></li>
            <li><a href="./about">About Us</a></li>
            <li><a href="./contact">Contact Us</a></li>
          </ul>
        </nav>

        <nav className="footer-links" aria-label="Categories">
          <h4>Categories</h4>
          <ul>
            <li><a href="./events#tech">Tech Events</a></li>
            <li><a href="./events#cultural">Cultural Fests</a></li>
            <li><a href="./events#sports">Sports Meets</a></li>
          </ul>
        </nav>

        <div className="footer-newsletter">
          <h4>Stay Updated</h4>
          <p>Get notified about new events and fests.</p>
          <form className="newsletter-form" onSubmit={handleSubscribe}>
            <input
              type="email"
              name="newsletter-email"
              placeholder="Your email"
              aria-label="Newsletter email"
              required
            />
            <button type="submit" className="btn-mini" disabled={isSubmitting}>
              {isSubmitting ? "Subscribing…" : "Subscribe"}
            </button>
          </form>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 CampusPulse. All rights reserved.</p>
      </div>
    </footer>
  );
}