import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function LoadingPage() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = window.setTimeout(() => {
      navigate("/", { replace: true });
    }, 3500);

    return () => window.clearTimeout(timer);
  }, [navigate]);

  return (
    <main className="loading-screen">
      <div className="loading-content">
        <p className="loading-logo">campus<span>pulse</span>.</p>

        <div className="loading-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>

        <p className="loading-text" role="status">
          Getting your campus ready...
        </p>
      </div>
    </main>
  );
}