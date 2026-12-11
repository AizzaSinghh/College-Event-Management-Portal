import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { usePortal } from "../context/PortalContext.jsx";
import { getDashboardIdentity } from "./ProfilePage.jsx";
import {
    deleteOrganizerEvent,
    getOrganizerEvents,
    getOrganizerRegistrations,
    saveOrganizerEvent,
} from "../eventStorage.js";

const actions = [
    {
        title: "Create New Event",
        description: "Add a fest, workshop or meet to the portal",
        color: "pink",
        icon: "M12 5v14M5 12h14",
        target: "#manage-events",
    },
    {
        title: "Manage Members",
        description: "View and approve club membership requests",
        color: "blue",
        icon: "M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M23 21v-2a4 4 0 00-3-3.87",
    },
    {
        title: "View Registrations",
        description: "See who's signed up for your events",
        color: "green",
        icon: "M9 11l3 3L22 4M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11",
        target: "#recent-registrations",
    },
    {
        title: "Edit Club Profile",
        description: "Update your club's description and photo",
        color: "pinkdark",
        icon: "M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z",
        route: "/profile-organizer",
    },
];

function readDashboard(email) {
    try {
        return {
            events: getOrganizerEvents(email),
            registrations: getOrganizerRegistrations(email),
            error: "",
        };
    } catch {
        return {
            events: [],
            registrations: [],
            error: "Could not read your saved organizer data.",
        };
    }
}

function QuickActions({ onCreate }) {
    return (
        <section className="dash-section">
            <div className="dash-section-heading"><h2>Quick Actions</h2></div>

            <div className="dash-actions-grid">
                {actions.map(({ title, description, color, icon, target, route }) => {
                    const className = `dash-action-card dash-action-${color}`;
                    const content = (
                        <>
                            <span className="dash-action-icon">
                                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                                    <path d={icon} />
                                    {color === "blue" && <circle cx="9" cy="7" r="4" />}
                                </svg>
                            </span>
                            <span className="dash-action-title">{title}</span>
                            <span className="dash-action-desc">{description}</span>
                        </>
                    );

                    if (route) {
                        return <Link to={route} className={className} key={title}>{content}</Link>;
                    }

                    return (
                        <a
                            href={target ?? "#"}
                            className={className}
                            key={title}
                            onClick={(event) => {
                                if (!target) {
                                    event.preventDefault();
                                    window.alert("Member management arrives together with club enrollment.");
                                } else if (target === "#manage-events") {
                                    onCreate();
                                }
                            }}
                        >
                            {content}
                        </a>
                    );
                })}
            </div>
        </section>
    );
}

function OrganizerDashboardContent({ user }) {
    const [dashboard, setDashboard] = useState(() => readDashboard(user.email));
    const [editing, setEditing] = useState(null);
    const [formVersion, setFormVersion] = useState(0);
    const [actionError, setActionError] = useState("");

    const { events, registrations, error } = dashboard;
    const { displayName, initials, avatarStyle } = getDashboardIdentity(user);

    function resetForm() {
        setEditing(null);
        setActionError("");
        setFormVersion((version) => version + 1);
    }

    function handleSave(event) {
        event.preventDefault();

        const fields = new FormData(event.currentTarget);
        const details = {
            title: fields.get("title").trim(),
            date: fields.get("date"),
            venue: fields.get("venue").trim(),
            category: fields.get("category").trim(),
        };

        if (!details.title || !details.venue || !details.category) {
            setActionError("Enter an event title, venue, and category.");
            return;
        }

        try {
            saveOrganizerEvent(user.email, details, editing?.id ?? null);
            setDashboard(readDashboard(user.email));
            resetForm();
        } catch (saveError) {
            setActionError(saveError.message || "Could not save the event.");
        }
    }

    function handleDelete(event) {
        if (!window.confirm(`Delete ${event.title}?`)) return;

        try {
            deleteOrganizerEvent(user.email, event.id);
            setDashboard(readDashboard(user.email));
            if (editing?.id === event.id) resetForm();
        } catch (deleteError) {
            setActionError(deleteError.message || "Could not delete the event.");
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
                        <span className="section-label">Organizer Dashboard</span>
                        <h1>Welcome back, {displayName}.</h1>
                        <p>Manage your events, members and club profile from here.</p>
                    </div>
                </div>

                <Link to="/profile-organizer" className="dash-edit-btn">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <path d="M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z" />
                    </svg>
                    Edit Profile
                </Link>
            </header>

            <section className="dash-stats" aria-label="Organizer statistics">
                <div className="dash-stat-card dash-stat-pink">
                    <span className="dash-stat-number">{events.length}</span>
                    <span className="dash-stat-label">Live Events</span>
                </div>
                <div className="dash-stat-card dash-stat-blue">
                    <span className="dash-stat-number">—</span>
                    <span className="dash-stat-label">Club Members</span>
                </div>
                <div className="dash-stat-card dash-stat-green">
                    <span className="dash-stat-number">{registrations.length}</span>
                    <span className="dash-stat-label">Event Registrations</span>
                </div>
            </section>

            <QuickActions onCreate={resetForm} />

            <section className="dash-section" id="manage-events">
                <div className="dash-section-heading">
                    <h2>{editing ? "Edit Event" : "Manage Local Events"}</h2>
                </div>

                <form key={formVersion} className="profile-form" onSubmit={handleSave}>
                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="event-title">Event title</label>
                            <input id="event-title" name="title" defaultValue={editing?.title ?? ""} required />
                        </div>
                        <div className="form-group">
                            <label htmlFor="event-date">Date</label>
                            <input id="event-date" name="date" type="date" defaultValue={editing?.date ?? ""} required />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="event-venue">Venue</label>
                            <input id="event-venue" name="venue" defaultValue={editing?.venue ?? ""} required />
                        </div>
                        <div className="form-group">
                            <label htmlFor="event-category">Category</label>
                            <input id="event-category" name="category" defaultValue={editing?.category ?? ""} required />
                        </div>
                    </div>

                    <button type="submit" className="btn-mini">
                        {editing ? "Save Changes" : "Create Event"}
                    </button>
                    {editing && (
                        <button type="button" className="btn-mini" onClick={resetForm}>
                            Cancel Edit
                        </button>
                    )}
                </form>

                {(actionError || error) && (
                    <p className="form-status error" role="alert">{actionError || error}</p>
                )}
            </section>

            <section className="dash-section dash-section-tinted">
                <div className="dash-section-heading">
                    <h2>Your Live Events</h2>
                    <Link to="/events" className="inline-link">View public events page →</Link>
                </div>

                <div className="category-grid">
                    {events.map((event) => {
                        const date = new Date(`${event.date}T00:00:00`);

                        return (
                            <div className="event-card" key={event.id}>
                                <div className="event-date event-date-blue">
                                    <span className="event-day">{event.date.slice(-2)}</span>
                                    <span className="event-month">
                                        {date.toLocaleDateString("en", { month: "short" }).toUpperCase()}
                                    </span>
                                </div>

                                <div className="event-info">
                                    <h3>{event.title}</h3>
                                    <p className="event-meta">{event.venue}</p>
                                    <p className="event-desc">{event.category}</p>
                                    <a
                                        href="#manage-events"
                                        className="btn-mini"
                                        onClick={() => {
                                            setEditing(event);
                                            setFormVersion((version) => version + 1);
                                            setActionError("");
                                        }}
                                    >
                                        Edit
                                    </a>
                                    <button type="button" className="btn-mini" onClick={() => handleDelete(event)}>
                                        Delete
                                    </button>
                                </div>
                            </div>
                        );
                    })}

                    {!error && events.length === 0 && (
                        <p className="empty-state">No local events created yet.</p>
                    )}
                </div>
            </section>

            <section className="dash-section" id="recent-registrations">
                <div className="dash-section-heading"><h2>Recent Registrations</h2></div>

                <div className="dash-table-wrap">
                    <table className="dash-table">
                        <thead>
                            <tr><th>Name</th><th>Event</th><th>Status</th></tr>
                        </thead>
                        <tbody>
                            {registrations.map((entry) => (
                                <tr key={`${entry.eventId}-${entry.email}`}>
                                    <td>{entry.name || entry.email}</td>
                                    <td>{events.find((event) => event.id === entry.eventId)?.title}</td>
                                    <td><span className="dash-status dash-status-confirmed">Confirmed</span></td>
                                </tr>
                            ))}
                            {!error && registrations.length === 0 && (
                                <tr><td colSpan={3}>No registrations for your events yet.</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </section>
        </main>
    );
}

export default function OrganizerDashboard() {
    const { user } = usePortal();

    if (!user) return <Navigate to="/signin" replace />;
    if (user.role !== "organizer") return <Navigate to="/dashboard-student" replace />;

    return <OrganizerDashboardContent key={user.email} user={user} />;
}