import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { usePortal } from "../context/PortalContext.jsx";
import {
  getSavedEventIds,
  registerForEvent,
  toggleSavedEvent,
} from "../eventStorage.js";

const events = [
  {
    id: "event-1",
    eventId: "hackout",
    title: "TechFest 2026: Hackout",
    day: "14",
    month: "AUG",
    color: "pink",
    time: "10:00 AM",
    venue: "Main Auditorium",
    description: "24-hour hackathon with prizes worth ₹50,000. Teams of up to 4.",
    category: "tech",
  },
  {
    id: "event-2",
    eventId: "openmic",
    title: "Open Mic Night",
    day: "18",
    month: "AUG",
    color: "blue",
    time: "6:00 PM",
    venue: "Amphitheatre",
    description: "Music, poetry and stand-up — hosted by the Music & Literary Clubs.",
    category: "cultural",
  },
  {
    id: "event-3",
    eventId: "football",
    title: "Inter-College Football Meet",
    day: "22",
    month: "AUG",
    color: "green",
    time: "4:00 PM",
    venue: "Sports Ground",
    description: "Cheer on the college team in the season opener against rival colleges.",
    category: "sports",
  },
  {
    id: "event-4",
    eventId: "design",
    title: "Design Bootcamp",
    day: "29",
    month: "AUG",
    color: "pink",
    time: "11:00 AM",
    venue: "Seminar Hall 2",
    description: "A hands-on UI/UX workshop run by seniors — laptops recommended.",
    category: "workshops",
  },
];

export default function HomeEvents() {
  const { user } = usePortal();
  const navigate = useNavigate();
  const studentEmail = user?.role === "student" ? user.email : null;
  const [savedIds, setSavedIds] = useState([]);

  useEffect(() => {
    try {
      setSavedIds(getSavedEventIds(studentEmail));
    } catch {
      setSavedIds([]);
    }
  }, [studentEmail]);

  function canUseStudentActions() {
    if (!user) {
      window.alert("Please sign in as a student first.");
      navigate("/signin");
      return false;
    }

    if (user.role !== "student") {
      window.alert("Only students can register or save events.");
      return false;
    }

    return true;
  }

  function handleRegister(click, event) {
    click.preventDefault();
    if (!canUseStudentActions()) return;

    try {
      const registered = registerForEvent(
        {
          id: event.eventId,
          title: event.title,
          day: event.day,
          month: event.month,
          meta: `${event.time} • ${event.venue}`,
        },
        user,
      );

      window.alert(
        registered
          ? `Registered for ${event.title}. You can see it on your dashboard.`
          : "You are already registered for this event.",
      );
    } catch {
      window.alert("Could not save your registration. Please try again.");
    }
  }

  function handleSave(eventId) {
    if (!canUseStudentActions()) return;

    try {
      setSavedIds(toggleSavedEvent(eventId, studentEmail));
    } catch {
      window.alert("Could not update your saved events. Please try again.");
    }
  }
  return (
    <section className="events-section">
      <div className="events-heading">
        <span className="section-label">Don't Miss Out</span>
        <h2>Upcoming Events</h2>
        <p>
          Here's what's happening on campus this month — grab your spot before it fills up.
        </p>
      </div>

      <div className="events-wrapper">
        <a
          href="#event-1"
          className="scroll-arrow arrow-left"
          aria-label="Scroll to start"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </a>

        <div className="events-row">
          {events.map((event) => (
            <div className="event-card" id={event.id} key={event.id}>
              <div className={`event-date event-date-${event.color}`}>
                <span className="event-day">{event.day}</span>
                <span className="event-month">{event.month}</span>
              </div>

              <div className="event-info">
                <h3>{event.title}</h3>
                <p className="event-meta">{event.time} • {event.venue}</p>
                <p className="event-desc">{event.description}</p>
                <a
                  href={`./events#${event.category}`}
                  className="btn-mini"
                  onClick={(click) => handleRegister(click, event)}
                >
                  Register
                </a>

                <button
                  type="button"
                  className="btn-mini"
                  aria-pressed={savedIds.includes(event.eventId)}
                  onClick={() => handleSave(event.eventId)}
                >
                  {savedIds.includes(event.eventId) ? "Saved ✓" : "Save Event"}
                </button>
              </div>
            </div>
          ))}
        </div>

        <a
          href="#event-4"
          className="scroll-arrow arrow-right"
          aria-label="Scroll to end"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </a>
      </div>
    </section>
  );
}