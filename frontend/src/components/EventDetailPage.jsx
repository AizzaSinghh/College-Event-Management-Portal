import { useNavigate } from "react-router-dom";
import { usePortal } from "../context/PortalContext.jsx";
import { registerForEvent } from "../eventStorage.js";
import hackoutImage from "../../../images/techevent.jpg";

const hackout = {
    id: "hackout",
    title: "TechFest 2026: Hackout",
    day: "14",
    month: "AUG",
    meta: "10:00 AM • Main Auditorium",
};

const schedule = [
    { time: "10:00 AM", description: "Check-in & team formation" },
    { time: "11:00 AM", description: "Problem statements released" },
    { time: "12:00 PM", description: "Hacking begins" },
    { time: "Next day, 10:00 AM", description: "Submissions close" },
    { time: "Next day, 1:00 PM", description: "Live demos & judging" },
    { time: "Next day, 4:00 PM", description: "Prize distribution" },
];

const rules = [
    "Teams must have 2–4 members, all currently enrolled students.",
    "All code must be written during the 24-hour window — pre-built projects are not eligible.",
    "Use of open-source libraries and APIs is allowed and encouraged.",
    "Each team must submit a working demo and a short presentation before the deadline.",
];

const eventFacts = [
    {
        label: "14–15 August 2026",
        icon: (
            <>
                <rect x="3" y="4" width="18" height="18" rx="2" />
                <path d="M16 2v4M8 2v4M3 10h18" />
            </>
        ),
    },
    {
        label: "10:00 AM onwards",
        icon: (
            <>
                <circle cx="12" cy="12" r="10" />
                <path d="M12 6v6l4 2" />
            </>
        ),
    },
    {
        label: "Main Auditorium",
        icon: (
            <>
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                <circle cx="12" cy="10" r="3" />
            </>
        ),
    },
    {
        label: "Teams of up to 4",
        icon: (
            <>
                <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
            </>
        ),
    },
    {
        label: "Prizes worth ₹50,000",
        icon: (
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14 2 9.27l6.91-1.01z" />
        ),
    },
];

export default function EventDetailPage() {
    const { user } = usePortal();
    const navigate = useNavigate();

    function handleRegister() {
        if (!user) {
            window.alert("Please sign in as a student first.");
            navigate("/signin");
            return;
        }

        if (user.role !== "student") {
            window.alert("Only students can register for events.");
            return;
        }

        try {
            const registered = registerForEvent(hackout, user);
            window.alert(
                registered
                    ? `Registered for ${hackout.title}.`
                    : "You are already registered for this event.",
            );
        } catch {
            window.alert("Could not save your registration. Please try again.");
        }
    }

    return (
        <main className="grid-bg">
            <header className="detail-banner">
                <img src={hackoutImage} alt="TechFest 2026 Hackathon" />
                <div className="detail-banner-overlay">
                    <span className="category-tag category-tag-blue">Technical</span>
                    <h1>{hackout.title}</h1>
                </div>
            </header>

            <div className="detail-layout">
                <div className="detail-main">
                    <section className="detail-section">
                        <h2>About the Event</h2>
                        <p>
                            Hackout is CampusPulse's flagship 24-hour hackathon, bringing
                            together the sharpest coders, designers, and problem-solvers on
                            campus. Teams of up to 4 will build a working prototype from
                            scratch, tackling real-world problem statements across web, AI,
                            and sustainability tracks.
                        </p>
                        <p>
                            Mentors from partner startups will be available throughout the
                            night, and the event closes with live demos judged by a panel of
                            industry professionals and faculty.
                        </p>
                    </section>

                    <section className="detail-section">
                        <h2>Schedule</h2>
                        <div className="schedule-list">
                            {schedule.map(({ time, description }) => (
                                <div className="schedule-item" key={time}>
                                    <span className="schedule-time">{time}</span>
                                    <span className="schedule-desc">{description}</span>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="detail-section">
                        <h2>Rules</h2>
                        <ul className="detail-list">
                            {rules.map((rule) => <li key={rule}>{rule}</li>)}
                        </ul>
                    </section>
                </div>

                <aside className="detail-sidebar">
                    <div className="detail-sidebar-card">
                        {eventFacts.map(({ label, icon }) => (
                            <div className="detail-info-row" key={label}>
                                <svg
                                    width="18"
                                    height="18"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    aria-hidden="true"
                                >
                                    {icon}
                                </svg>
                                <span>{label}</span>
                            </div>
                        ))}

                        <button
                            type="button"
                            className="btn-pill detail-register-btn"
                            onClick={handleRegister}
                        >
                            <svg
                                className="btn-star"
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                aria-hidden="true"
                            >
                                <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 16.8l-6.2 4.6L8.17 14 2 9.4h7.6z" />
                            </svg>
                            Register Now
                        </button>
                    </div>
                </aside>
            </div>
        </main>
    );
}