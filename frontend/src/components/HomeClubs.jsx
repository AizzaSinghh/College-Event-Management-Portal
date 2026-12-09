import roboticsImage from "../../../images/club-1.jpg";
import danceImage from "../../../images/club-2.jpg";
import musicImage from "../../../images/club-3.jpg";
import photographyImage from "../../../images/club-4.jpg";
import literaryImage from "../../../images/club-5.jpg";
import codingImage from "../../../images/club-6.jpg";
import volunteeringImage from "../../../images/club-7.jpg";
import sportsImage from "../../../images/club-8.jpg";

export const clubs = [
  {
    slug: "robotics",
    name: "Robotics Club",
    category: "Technical",
    image: roboticsImage,
    description: "Building bots and competing at national-level tech fests since 2019.",
    members: 120,
  },
  {
    slug: "dance",
    name: "Dance Club",
    category: "Cultural",
    image: danceImage,
    description: "From classical to hip-hop — practice sessions every weekend on the main lawn.",
    members: 85,
  },
  {
    slug: "music",
    name: "Music Club",
    category: "Cultural",
    image: musicImage,
    description: "Jam sessions, open mics, and the college's official band, The Amplifiers.",
    members: 60,
  },
  {
    slug: "photography",
    name: "Photography Club",
    category: "Creative",
    image: photographyImage,
    description: "Covering every campus event, one frame at a time. Weekly photo-walks too.",
    members: 45,
  },
  {
    slug: "literary",
    name: "Literary Club",
    category: "Literary",
    image: literaryImage,
    description: "Debates, poetry slams, and the annual literary fest, Verbatim.",
    members: 70,
  },
  {
    slug: "coding",
    name: "Coding Club",
    category: "Technical",
    image: codingImage,
    description: "Weekly DSA sessions, hackathons, and open-source contribution drives.",
    members: 150,
  },
  {
    slug: "volunteering",
    name: "Volunteering Club",
    category: "Social",
    image: volunteeringImage,
    description: "NGO drives, blood donation camps, and community outreach programs.",
    members: 95,
  },
  {
    slug: "sports",
    name: "Sports Club",
    category: "Sports",
    image: sportsImage,
    description: "Football, badminton and athletics — represent your college at inter-college meets.",
    members: 200,
  },
];

export default function HomeClubs() {
  return (
    <section className="clubs-section">
      <h2 className="clubs-heading">Meet Our Clubs</h2>

      <div className="clubs-wrapper">
        <a href="#club-1" className="scroll-arrow arrow-left" aria-label="Scroll to start">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </a>

        <div className="clubs-row">
          {clubs.map((club, index) => (
            <div className="club-card" id={`club-${index + 1}`} key={club.slug}>
              <span className="club-tag">{club.category}</span>
              <img src={club.image} alt={club.name} />
              <h3>{club.name}</h3>
              <p>{club.description}</p>
              <a href={`./clubs#${club.slug}`} className="btn-enroll">
                Enroll Now
              </a>
              <span className="club-members">{club.members}+ members</span>
            </div>
          ))}
        </div>

        <a href="#club-8" className="scroll-arrow arrow-right" aria-label="Scroll to end">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </a>
      </div>
    </section>
  );
}