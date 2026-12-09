import communityImage from "../../../images/community.jpg";
import mishtiPhoto from "../../../images/member1.jpeg";
import aizzaPhoto from "../../../images/member2.jpeg";
import kudratPhoto from "../../../images/member3.jpeg";

const values = [
  {
    title: "Simplicity",
    color: "pink",
    description:
      "One portal instead of ten different sources — finding an event should take seconds, not scrolling.",
  },
  {
    title: "Community",
    color: "blue",
    description:
      "Clubs and students should be able to find each other easily, without needing an insider connection.",
  },
  {
    title: "Transparency",
    color: "green",
    description:
      "Clear event details, honest deadlines, no last-minute surprises about venues or timings.",
  },
];

const team = [
  { name: "Mishti Gogia", photo: mishtiPhoto },
  { name: "Aizza Singh", photo: aizzaPhoto },
  { name: "Kudrat Taneja", photo: kudratPhoto },
];

export default function AboutPage() {
  return (
    <main className="grid-bg">
      <header className="about-hero">
        <span className="section-label">About Us</span>
        <h1 className="about-hero-heading">
          Built By Students,<br />
          For Students.
        </h1>
        <p className="about-hero-sub">
          CampusPulse started as a simple idea — stop letting great events get
          lost in group chats and forgotten notice boards.
        </p>
      </header>

      <section className="about-story">
        <div className="about-story-photo">
          <img src={communityImage} alt="Students at a campus event" />
        </div>

        <div className="about-story-text">
          <span className="section-label">Our Story</span>
          <h2>Why We Built This.</h2>
          <p>
            Every semester, dozens of great events happen on campus — hackathons,
            fests, workshops, matches — and most students only hear about them
            after they've already happened.
          </p>
          <p>
            CampusPulse brings every event, every club, and every deadline into
            one place, so no one has to rely on a dozen different WhatsApp groups
            just to know what's going on.
          </p>
        </div>
      </section>

      <section className="values-section">
        <div className="values-heading">
          <span className="section-label">What We Stand For</span>
          <h2>Our Values</h2>
        </div>

        <div className="values-grid">
          {values.map(({ title, color, description }) => (
            <div className={`value-card value-${color}`} key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="team-section">
        <div className="team-heading">
          <span className="section-label">The People Behind It</span>
          <h2>Meet the Team</h2>
        </div>

        <div className="team-grid">
          {team.map(({ name, photo }) => (
            <div className="team-card" key={name}>
              <img
                className="team-photo"
                src={photo}
                alt={`Photo of ${name}`}
                width={400}
                height={400}
                loading="lazy"
              />
              <h4>{name}</h4>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}