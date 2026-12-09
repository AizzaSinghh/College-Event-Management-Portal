const events = [
  {
    id: "event-1",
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
                <a href={`./events#${event.category}`} className="btn-mini">
                  Register
                </a>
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