import { Fragment, useState } from "react";
import { usePortal } from "./context/PortalContext.jsx";
import HomeCards from "./components/HomeCards.jsx";
import HomeJoin from "./components/HomeJoin.jsx";
import HomeClubs from "./components/HomeClubs.jsx";
import HomeEvents from "./components/HomeEvents.jsx";
import HomeTestimonials from "./components/HomeTestimonials.jsx";
import HomeTimeline from "./components/HomeTimeline.jsx";
import SiteFooter from "./components/SiteFooter.jsx";
import ContactPage from "./components/ContactPage.jsx";
import AboutPage from "./components/AboutPage.jsx";
import ClubsPage from "./components/ClubsPage.jsx";
import ClubDetailPage from "./components/ClubDetailPage.jsx";
import EventsPage from "./components/EventsPage.jsx";
import EventDetailPage from "./components/EventDetailPage.jsx";
import AuthPage from "./components/AuthPage.jsx";
import StudentDashboard from "./components/StudentDashboard.jsx";
import OrganizerDashboard from "./components/OrganizerDashboard.jsx";
import ProfilePage from "./components/ProfilePage.jsx";
import TermsPage from "./components/TermsPage.jsx";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import LogoutPage from "./components/LogoutPage.jsx";
import ForgotPasswordPage from "./components/ForgotPasswordPage.jsx";
import LoadingPage from "./components/LoadingPage.jsx";


const navigation = [
  { label: "Home", href: "./" },
  { label: "Events", href: "./events" },
  { label: "Clubs", href: "./clubs" },
  { label: "About Us", href: "./about" },
  { label: "Contact Us", href: "./contact" },
];

const marqueeMessages = [
  "REGISTER NOW",
  "DISCOVER EVENTS",
  "JOIN CLUBS",
  "WORKSHOPS & FESTS",
  "MEET YOUR CAMPUS",
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user } = usePortal();

  return (
    <nav
      className={menuOpen ? "navbar nav-open" : "navbar"}
      aria-label="Main navigation"
    >
      <a href="./" className="logo">
        campus<span>pulse</span>.
      </a>

      <ul className="nav-links" id="main-navigation">
        {navigation.map(({ label, href }) => {
          const path = href.slice(1);
          const isMigrated = ["/", "/about", "/contact", "/clubs", "/events"].includes(path);

          return (
            <li key={label}>
              {isMigrated ? (
                <Link to={path} onClick={() => setMenuOpen(false)}>
                  {label}
                </Link>
              ) : (
                <a href={href}>{label}</a>
              )}
            </li>
          );
        })}
      </ul>

      <div className="nav-actions">
        {user ? (
          <>
            <a href={`./dashboard-${user.role}`} className="btn btn-ghost">
              My Dashboard
            </a>
            <Link to="/logout" className="btn btn-primary">
              Log Out
            </Link>
          </>
        ) : (
          <>
            <a href="./signin" className="btn btn-ghost">
              Sign In
            </a>
            <a href="./signup" className="btn btn-primary">
              Sign Up
            </a>
          </>
        )}
      </div>

      <button
        type="button"
        className="nav-toggle"
        aria-label="Toggle navigation"
        aria-controls="main-navigation"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span />
        <span />
        <span />
      </button>
    </nav>
  );
}

function HomeHero() {
  return (
    <header className="hero">
      <div className="hero-content">
        <span className="tag-chip">Where campus life comes alive</span>

        <h1 className="hero-heading">
          Every event. <br />
          <span className="highlight">Every fest.</span><br />
          One portal.
        </h1>

        <p className="hero-sub">
          Discover fests, workshops and competitions happening across campus
          — and register in one click.
        </p>

        <div className="hero-actions">
          <a href="./events" className="btn-pill">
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
            Explore Events
          </a>
        </div>
      </div>
    </header>
  );
}

function HomeMarquee() {
  const messages = [...marqueeMessages, ...marqueeMessages];

  return (
    <div className="marquee">
      <div className="marquee-track">
        {[0, 1].map((group) => (
          <div
            className="marquee-group"
            key={group}
            aria-hidden={group === 1 ? true : undefined}
          >
            {messages.map((message, index) => (
              <Fragment key={`${message}-${index}`}>
                <span>{message}</span>
                <span className="dot">•</span>
              </Fragment>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function Announcement() {
  return (
    <div className="announce-strip">
      Registrations for Fest Season are now open!
    </div>
  );
}

function HomePage() {
  return (
    <>
      <div className="page-wrapper">
        <Announcement />
        <Navbar />
        <HomeHero />
        <HomeMarquee />
      </div>

      <HomeCards />
      <HomeJoin />
      <HomeClubs />
      <HomeEvents />
      <HomeStats />
      <HomeTestimonials />
      <HomeTimeline />
    </>
  );
}

function PublicPage({ children }) {
  return (
    <>
      <Announcement />
      <Navbar />
      {children}
    </>
  );
}

export default function App() {
  const { pathname } = useLocation();
  return (
    <>
      <Routes>
        <Route
          path="/"
          element={
            <HomePage />
          } />
        <Route
          path="/contact"
          element={
            <PublicPage>
              <ContactPage />
            </PublicPage>
          }
        />
        <Route
          path="/about"
          element={
            <PublicPage>
              <AboutPage />
            </PublicPage>
          } />
        <Route
          path="/clubs"
          element={
            <PublicPage>
              <ClubsPage />
            </PublicPage>
          }
        />
        <Route
          path="/club-detail"
          element={
            <PublicPage>
              <ClubDetailPage />
            </PublicPage>
          }
        />
        <Route
          path="/events"
          element={
            <PublicPage>
              <EventsPage />
            </PublicPage>
          }
        />
        <Route
          path="/event-detail"
          element={
            <PublicPage>
              <EventDetailPage />
            </PublicPage>
          }
        />
        <Route
          path="/signin"
          element={
            <PublicPage>
              <AuthPage key="signin" />
            </PublicPage>
          }
        />

        <Route
          path="/signup"
          element={
            <PublicPage>
              <AuthPage key="signup" isSignup />
            </PublicPage>
          }
        />
        <Route
          path="/dashboard-student"
          element={
            <PublicPage>
              <StudentDashboard />
            </PublicPage>
          }
        />
        <Route
          path="/dashboard-organizer"
          element={
            <PublicPage>
              <OrganizerDashboard />
            </PublicPage>
          }
        />
        <Route
          path="/profile-student"
          element={
            <PublicPage>
              <ProfilePage role="student" />
            </PublicPage>
          }
        />

        <Route
          path="/profile-organizer"
          element={
            <PublicPage>
              <ProfilePage role="organizer" />
            </PublicPage>
          }
        />
        <Route
          path="/terms"
          element={
            <PublicPage>
              <TermsPage />
            </PublicPage>
          }
        />
        <Route path="/logout" element={<LogoutPage />} />
        <Route path="/loading" element={<LoadingPage />} />
        <Route
          path="/forgot-password"
          element={
            <PublicPage>
              <ForgotPasswordPage />
            </PublicPage>
          }
        />
        <Route
          path="*"
          element={
            <>
              <Navbar />
              <main className="grid-bg">
                <h1>Page unavailable</h1>
                <Link to="/">Back to Home</Link>
              </main>
            </>
          }
        />
      </Routes>

      {!["/logout", "/loading"].includes(pathname.replace(/\/+$/, "")) && (
        <SiteFooter />
      )}
    </>
  );
}

function HomeStats() {
  const stats = [
    { number: "50+", label: "Events Hosted" },
    { number: "15", label: "Active Clubs" },
    { number: "2,000+", label: "Students Registered" },
    { number: "₹1L+", label: "Prizes Distributed" },
  ];

  return (
    <section className="stats-section" aria-label="CampusPulse statistics">
      <div className="stats-grid">
        {stats.map(({ number, label }) => (
          <div className="stat-item" key={label}>
            <span className="stat-number">{number}</span>
            <span className="stat-label">{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}