import registrationImage from "../../../images/registration.jpg";
import workshopImage from "../../../images/workshop.jpg";
import festImage from "../../../images/fest.jpg";
import sportsImage from "../../../images/sports.jpg";
import clubMeetImage from "../../../images/clubmeet.jpg";
import techEventImage from "../../../images/techevent.jpg";

const cards = [
  {
    id: "card-1",
    image: registrationImage,
    alt: "Students at event registration desk",
    title: "Register for Events",
    description: "Browse every fest, workshop and competition happening on campus.",
  },
  {
    id: "card-2",
    image: workshopImage,
    alt: "Students in a hands-on workshop",
    title: "Attend Workshops",
    description: "Hands-on sessions run by clubs and departments across campus.",
  },
  {
    id: "card-3",
    image: festImage,
    alt: "Cultural fest performance",
    title: "Explore Fests",
    description: "Cultural nights, competitions and performances all year round.",
  },
  {
    id: "card-4",
    image: sportsImage,
    alt: "College sports event",
    title: "Join Sports Meets",
    description: "Track matches, register your team, and cheer on your college.",
  },
  {
    id: "card-5",
    image: clubMeetImage,
    alt: "Students in a club meeting",
    title: "Join a Club",
    description: "Find your people — from coding clubs to dance crews.",
  },
  {
    id: "card-6",
    image: techEventImage,
    alt: "Tech event or hackathon",
    title: "Tech Events",
    description: "Hackathons, coding contests and speaker sessions.",
  },
];

export default function HomeCards() {
  return (
    <section className="cards-section">
      <div className="cards-heading">
        <span className="section-label">Welcome to CampusPulse</span>
        <h2>
          For The Overwhelmed, The Deadline-Chaser<br />
          And The Fest-Obsessed.
        </h2>
        <p>
          Helping students simplify their campus journey, find their people,
          and never miss a fest — one event at a time.
        </p>
      </div>

      <div className="cards-wrapper">
        <a href="#card-1" className="scroll-arrow arrow-left" aria-label="Scroll to start">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </a>

        <div className="cards-row">
          {cards.map(({ id, image, alt, title, description }) => (
            <div className="card" id={id} key={id}>
              <img src={image} alt={alt} />
              <div className="card-caption">
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </div>
          ))}
        </div>

        <a href="#card-6" className="scroll-arrow arrow-right" aria-label="Scroll to end">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </a>
      </div>
    </section>
  );
}