const testimonials = [
  {
    id: "testimonial-1",
    quote: "Found out about the hackathon through CampusPulse and ended up winning second place. Wouldn't have known about it otherwise.",
    initials: "AM",
    color: "navy",
    name: "Ansh Mehta",
    year: "3rd Year, CSE",
  },
  {
    id: "testimonial-2",
    quote: "The reminder emails before each fest are a lifesaver. I used to miss registrations all the time before this.",
    initials: "RK",
    color: "coral",
    name: "Riya Kapoor",
    year: "2nd Year, ECE",
  },
  {
    id: "testimonial-3",
    quote: "Joined the Dance Club through this portal in my first week. Best decision of freshman year, honestly.",
    initials: "KS",
    color: "olive",
    name: "Kabir Singh",
    year: "1st Year, Mechanical",
  },
  {
    id: "testimonial-4",
    quote: "As a club coordinator, managing sign-ups used to be a mess of spreadsheets. This portal fixed that completely.",
    initials: "ST",
    color: "plum",
    name: "Sara Thomas",
    year: "4th Year, IT",
  },
];

export default function HomeTestimonials() {
  return (
    <section className="testimonials-section">
      <div className="testimonials-heading">
        <span className="section-label">In Their Words</span>
        <h2>What Students Are Saying</h2>
      </div>

      <div className="testimonials-wrapper">
        <a
          href="#testimonial-1"
          className="scroll-arrow arrow-left"
          aria-label="Scroll to start"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </a>

        <div className="testimonials-row">
          {testimonials.map(({ id, quote, initials, color, name, year }) => (
            <div className="testimonial-card" id={id} key={id}>
              <p className="testimonial-quote">{`"${quote}"`}</p>
              <div className="testimonial-author">
                <span className={`avatar-initials avatar-${color}`}>
                  {initials}
                </span>
                <div>
                  <h4>{name}</h4>
                  <span>{year}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <a
          href="#testimonial-4"
          className="scroll-arrow arrow-right"
          aria-label="Scroll to end"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M9 18l6-6-6-6" />
          </svg>
        </a>
      </div>
    </section>
  );
}