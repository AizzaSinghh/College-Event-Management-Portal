import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { usePortal } from "../context/PortalContext.jsx";

export default function LogoutPage() {
  const { user, signOut } = usePortal();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) signOut();
  }, [user, signOut]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      navigate("/", { replace: true });
    }, 3000);

    return () => window.clearTimeout(timer);
  }, [navigate]);

  return (
    <main className="logout-screen">
      <div className="logout-content">
        <div className="logout-icon">
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" />
            <path d="M16 17l5-5-5-5" />
            <path d="M21 12H9" />
          </svg>
        </div>

        <h1 className="logout-heading">You have been successfully logged out</h1>
        <p className="logout-text">Redirecting you to the homepage...</p>

        <Link to="/" replace className="btn-pill">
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
          Back to Home Now
        </Link>
      </div>
    </main>
  );
}