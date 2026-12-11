import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { usePortal } from "../context/PortalContext.jsx";
import { cancelRegistration, getRegistrations } from "../eventStorage.js";
import { getDashboardIdentity } from "./ProfilePage.jsx";

const dateColors = ["pink", "blue", "green"];
const starPath =
    "M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 16.8l-6.2 4.5 2.4-7.4L2 9.4h7.6z";

function StudentDashboardContent({ user }) {
    const [dashboard, setDashboard] = useState(() => {
        try {
            return { registrations: getRegistrations(user.email), error: "" };
        } catch {
            return { registrations: [], error: "Could not load your registrations." };
        }
    });
    const { registrations, error } = dashboard;

    const { displayName, initials, avatarStyle } = getDashboardIdentity(user);

    function handleCancel(eventId) {
        if (!window.confirm("Cancel this registration?")) return;

        try {
            const remaining = cancelRegistration(eventId, user.email);
            setDashboard({ registrations: remaining, error: "" });
        } catch {
            setDashboard((current) => ({
                ...current,
                error: "Could not cancel your registration. Please try again.",
            }));
        }
    }

    return (
        <main className="grid-bg">
            <header className="dash-welcome">
                <div className="dash-welcome-left">
                    <span className="dash-avatar" style={avatarStyle} aria-hidden="true">
                        {initials}
                    </span>
                    <div>
                        <span className="section-label">Student Dashboard</span>
                        <h1>Welcome back, {displayName}.</h1>
                        <p>Here's what's happening with your events and clubs.</p>
                    </div>
                </div>

                <Link to="/profile-student" className="dash-edit-btn">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <path d="M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z" />
                    </svg>
                    Edit Profile
                </Link>
            </header>

            <section className="dash-stats" aria-label="Dashboard statistics">
                <div className="dash-stat-card dash-stat-pink">
                    <span className="dash-stat-number">{registrations.length}</span>
                    <span className="dash-stat-label">Events Registered</span>
                </div>
                <div className="dash-stat-card dash-stat-blue">
                    <span className="dash-stat-number">—</span>
                    <span className="dash-stat-label">Clubs Joined</span>
                </div>
                <div className="dash-stat-card dash-stat-green">
                    <span className="dash-stat-number">—</span>
                    <span className="dash-stat-label">Upcoming This Week</span>
                </div>
            </section>

            <section className="dash-section">
                <div className="dash-section-heading">
                    <h2>My Upcoming Events</h2>
                    <Link to="/events" className="inline-link">Browse all events →</Link>
                </div>

                {error && <p className="form-status error" role="alert">{error}</p>}

                <div className="category-grid">
                    {registrations.map((entry, index) => (
                        <div className="event-card" key={entry.eventId}>
                            <div className={`event-date event-date-${dateColors[index % dateColors.length]}`}>
                                <span className="event-day">{entry.day}</span>
                                <span className="event-month">{entry.month}</span>
                            </div>

                            <div className="event-info">
                                <h3>{entry.title}</h3>
                                <p className="event-meta">{entry.meta}</p>
                                <p className="event-desc">You're registered.</p>

                                {entry.eventId === "hackout" && (
                                    <Link to="/event-detail" className="btn-mini">View Details</Link>
                                )}

                                <button
                                    type="button"
                                    className="btn-mini"
                                    onClick={() => handleCancel(entry.eventId)}
                                >
                                    Cancel
                                </button>
                            </div>
                        </div>
                    ))}

                    {!error && registrations.length === 0 && (
                        <p className="empty-state">
                            You have not registered for any events yet.{" "}
                            <Link to="/events" className="inline-link">Browse events →</Link>
                        </p>
                    )}
                </div>
            </section>

            <section className="dash-section dash-section-tinted">
                <div className="dash-section-heading">
                    <h2>My Clubs</h2>
                    <Link to="/clubs" className="inline-link">Browse all clubs →</Link>
                </div>
            </section>

            <section className="dash-cta">
                <h2>Looking for something new?</h2>
                <p>Explore every event and club on campus, all in one place.</p>
                <div className="dash-cta-buttons">
                    <Link to="/events" className="btn-pill">
                        <svg className="btn-star" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d={starPath} />
                        </svg>
                        Explore Events
                    </Link>
                    <Link to="/clubs" className="btn-pill">
                        <svg className="btn-star" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d={starPath} />
                        </svg>
                        Browse Clubs
                    </Link>
                </div>
            </section>
        </main>
    );
}

export default function StudentDashboard() {
    const { user } = usePortal();

    if (!user) return <Navigate to="/signin" replace />;
    if (user.role !== "student") return <Navigate to="/events" replace />;

    return <StudentDashboardContent key={user.email} user={user} />;
}