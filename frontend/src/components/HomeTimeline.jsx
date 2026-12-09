const milestones = [
  {
    month: "AUG",
    title: "TechFest: Hackout",
    description: "24-hour hackathon kicks off the semester",
    color: "pink",
  },
  {
    month: "SEP",
    title: "Cultural Week",
    description: "Dance, music and drama across five days",
    color: "blue",
  },
  {
    month: "OCT",
    title: "Sports Meet",
    description: "Inter-department athletics and finals",
    color: "green",
  },
  {
    month: "NOV",
    title: "Literary Fest: Verbatim",
    description: "Debates, poetry slams and author talks",
    color: "pink",
  },
  {
    month: "DEC",
    title: "Annual Fest Finale",
    description: "The biggest three-day celebration of the year",
    color: "blue",
  },
];

export default function HomeTimeline() {
  return (
    <section className="timeline-section">
      <div className="timeline-heading">
        <span className="section-label">Plan Your Semester</span>
        <h2>The Fest Roadmap</h2>
        <p>Every major event this semester, mapped out so you never lose track.</p>
      </div>

      <div className="timeline">
        <div className="timeline-line" />

        {milestones.map(({ month, title, description, color }, index) => {
          const isTop = index % 2 === 0;

          return (
            <div
              className={`timeline-item ${isTop ? "item-top" : "item-bottom"}`}
              key={month}
            >
              {!isTop && <div className="timeline-dot" />}

              <div className={`timeline-content timeline-${color}`}>
                <span className="timeline-month">{month}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>

              {isTop && <div className="timeline-dot" />}
            </div>
          );
        })}
      </div>
    </section>
  );
}