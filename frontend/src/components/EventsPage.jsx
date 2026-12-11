import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { usePortal } from "../context/PortalContext.jsx";
import featuredImage from "../../../images/techevent.jpg";
import {
  getPublishedEvents,
  getSavedEventIds,
  registerForEvent,
  toggleSavedEvent,
} from "../eventStorage.js";

const categories = [
  {
    id: "tech",
    chip: "Tech",
    label: "Technical",
    title: "Tech Events",
    color: "blue",
    tint: "a",
    events: [
      {
        id: "hackout",
        day: "14",
        month: "AUG",
        title: "TechFest 2026: Hackout",
        meta: "10:00 AM • Main Auditorium",
        description: "24-hour hackathon with prizes worth ₹50,000. Teams of up to 4.",
        detail: "/event-detail",
      },
      {
        id: "design",
        day: "29",
        month: "AUG",
        title: "Design Bootcamp",
        meta: "11:00 AM • Seminar Hall 2",
        description: "A hands-on UI/UX workshop run by seniors — laptops recommended.",
      },
    ],
  },
  {
    id: "cultural",
    chip: "Cultural",
    label: "Cultural",
    title: "Cultural Fests",
    color: "pink",
    tint: "b",
    events: [
      {
        id: "openmic",
        day: "18",
        month: "AUG",
        title: "Open Mic Night",
        meta: "6:00 PM • Amphitheatre",
        description: "Music, poetry and stand-up — hosted by the Music & Literary Clubs.",
      },
      {
        id: "cultural-week-opening",
        day: "05",
        month: "SEP",
        title: "Cultural Week Opening",
        meta: "5:00 PM • Main Lawn",
        description: "Dance, music and drama performances kicking off five days of celebration.",
      },
    ],
  },
  {
    id: "sports",
    chip: "Sports",
    label: "Sports",
    title: "Sports Meets",
    color: "green",
    tint: "a",
    events: [
      {
        id: "football",
        day: "22",
        month: "AUG",
        title: "Inter-College Football Meet",
        meta: "4:00 PM • Sports Ground",
        description: "Cheer on the college team in the season opener against rival colleges.",
      },
      {
        id: "annual-sports-meet",
        day: "12",
        month: "OCT",
        title: "Annual Sports Meet",
        meta: "8:00 AM • Sports Ground",
        description: "Inter-department athletics and track finals — sign up individually or as a team.",
      },
    ],
  },
  {
    id: "workshops",
    chip: "Workshops",
    label: "Workshops",
    title: "Workshops & Talks",
    color: "blue",
    tint: "b",
    events: [
      {
        id: "resume-linkedin-workshop",
        day: "03",
        month: "SEP",
        title: "Resume & LinkedIn Workshop",
        meta: "3:00 PM • Seminar Hall 1",
        description: "Get your resume reviewed by seniors and alumni ahead of placement season.",
      },
      {
        id: "public-speaking-bootcamp",
        day: "20",
        month: "SEP",
        title: "Public Speaking Bootcamp",
        meta: "2:00 PM • Seminar Hall 2",
        description: "A practical session on confident speaking, run by the Literary Club.",
      },
    ],
  },
];

function FeaturedEvent() {
  return (
    <section className="featured-section">
      <div className="featured-card">
        <div className="featured-card-photo">
          <img src={featuredImage} alt="TechFest 2026 Hackathon" />
          <span className="featured-badge">Featured Event</span>
        </div>

        <div className="featured-card-body">
          <span className="category-tag category-tag-blue">Technical</span>
          <h2>TechFest 2026: Hackout</h2>
          <p>
            CampusPulse's flagship 24-hour hackathon — teams of up to 4 build
            a working prototype from scratch, with mentors on-site and ₹50,000
            in prizes up for grabs.
          </p>

          <div className="featured-meta-row">
            <span className="featured-meta-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <rect x="3" y="4" width="18" height="18" rx="2" />
                <path d="M16 2v4M8 2v4M3 10h18" />
              </svg>
              14 Aug
            </span>
            <span className="featured-meta-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 6v6l4 2" />
              </svg>
              10:00 AM
            </span>
            <span className="featured-meta-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              Main Auditorium
            </span>
          </div>

          <Link to="/event-detail" className="btn-pill">
            <svg className="btn-star" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 16.8l-6.2 4.6L8.17 14 2 9.4h7.6z" />
            </svg>
            View Details
          </Link>
        </div>
      </div>
    </section>
  );
}

function EventCard({ event, color, isSaved, onRegister, onSave }) {
  return (
    <div className="event-card">
      <div className={`event-date event-date-${color}`}>
        <span className="event-day">{event.day}</span>
        <span className="event-month">{event.month}</span>
      </div>

      <div className="event-info">
        <h3>{event.title}</h3>
        <p className="event-meta">{event.meta}</p>
        <p className="event-desc">{event.description}</p>

        {event.detail ? (
          <Link to={event.detail} className="btn-mini">View Details</Link>
        ) : (
          <button type="button" className="btn-mini" onClick={() => onRegister(event)}>
            Register
          </button>
        )}

        <button
          type="button"
          className="btn-mini"
          aria-pressed={isSaved}
          onClick={() => onSave(event.id)}
        >
          {isSaved ? "Saved ✓" : "Save Event"}
        </button>
      </div>
    </div>
  );
}

function loadPublishedEvents() {
  try {
    return { events: getPublishedEvents(), error: "" };
  } catch {
    return { events: [], error: "Could not load organizer-created events." };
  }
}

function toEventCardData(event) {
  const date = new Date(`${event.date}T00:00:00`);
  const isValidDate = !Number.isNaN(date.getTime());

  return {
    id: event.id,
    title: event.title,
    day: isValidDate ? String(date.getDate()).padStart(2, "0") : "—",
    month: isValidDate
      ? date.toLocaleDateString("en", { month: "short" }).toUpperCase()
      : "",
    meta: event.venue,
    description: event.category,
  };
}

export default function EventsPage() {
  const { user } = usePortal();
  const { hash } = useLocation();
  const navigate = useNavigate();
  const email = user?.role === "student" ? user.email : null;
  const [savedIds, setSavedIds] = useState([]);
  const [{ events: publishedEvents, error: publishedError }] = useState(
    loadPublishedEvents,
  );

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    }
  }, [hash]);

  useEffect(() => {
    try {
      setSavedIds(getSavedEventIds(email));
    } catch (error) {
      setSavedIds([]);
      console.warn("Could not load saved events.", error);
    }
  }, [email]);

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

  function handleRegister(event) {
    if (!canUseStudentActions()) return;

    try {
      const registered = registerForEvent(event, user);
      window.alert(
        registered
          ? `Registered for ${event.title}.`
          : "You are already registered for this event.",
      );
    } catch {
      window.alert("Could not save your registration. Please try again.");
    }
  }

  function handleSave(eventId) {
    if (!canUseStudentActions()) return;

    try {
      setSavedIds(toggleSavedEvent(eventId, email));
    } catch {
      window.alert("Could not update your saved events. Please try again.");
    }
  }

  return (
    <main className="grid-bg">
      <header className="events-page-hero">
        <span className="section-label">What's Happening</span>
        <h1 className="events-page-heading">
          Every Event.<br />
          All In One Place.
        </h1>
        <p className="events-page-sub">
          Browse everything happening on campus this semester — filter by
          category to find exactly what you're looking for.
        </p>
        <div className="category-chips">
          {categories.map(({ id, chip }) => (
            <a href={`#${id}`} className="chip-link" key={id}>{chip}</a>
          ))}
        </div>
      </header>

      <div className="page-stat-strip">
        <span className="page-stat-pill"><strong>8</strong> Events This Month</span>
        <span className="page-stat-pill"><strong>4</strong> Categories</span>
        <span className="page-stat-pill"><strong>2,000+</strong> Registered</span>
      </div>

      <FeaturedEvent />

      {publishedError && (
        <p className="form-status error" role="alert">{publishedError}</p>
      )}

      {publishedEvents.length > 0 && (
        <section className="event-category tint-b" id="new-events">
          <div className="category-heading">
            <span className="category-tag category-tag-pink">New</span>
            <h2>Newly Added Events</h2>
          </div>

          <div className="category-grid">
            {publishedEvents.map((event) => (
              <EventCard
                key={event.id}
                event={toEventCardData(event)}
                color="pink"
                isSaved={savedIds.includes(event.id)}
                onRegister={handleRegister}
                onSave={handleSave}
              />
            ))}
          </div>
        </section>
      )}

      {categories.map((category) => (
        <section
          className={`event-category tint-${category.tint}`}
          id={category.id}
          key={category.id}
        >
          <div className="category-heading">
            <span className={`category-tag category-tag-${category.color}`}>
              {category.label}
            </span>
            <h2>{category.title}</h2>
          </div>

          <div className="category-grid">
            {category.events.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                color={category.color}
                isSaved={savedIds.includes(event.id)}
                onRegister={handleRegister}
                onSave={handleSave}
              />
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}