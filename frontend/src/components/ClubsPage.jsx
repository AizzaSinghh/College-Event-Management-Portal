import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { clubs } from "./HomeClubs.jsx";

const clubsBySlug = Object.fromEntries(clubs.map((club) => [club.slug, club]));

const spotlightOrder = [
  "robotics", "coding", "sports", "dance",
  "music", "photography", "literary", "volunteering",
];

const categories = [
  {
    id: "technical",
    label: "Technical",
    heading: "Technical Clubs",
    tint: "a",
    color: "blue",
    clubs: [
      { slug: "robotics", percent: 80 },
      { slug: "coding", percent: 95, barColor: "blue" },
    ],
  },
  {
    id: "cultural",
    label: "Cultural",
    heading: "Cultural Clubs",
    tint: "b",
    color: "pink",
    clubs: [
      { slug: "dance", percent: 55 },
      { slug: "music", percent: 40 },
      { slug: "literary", percent: 47, tag: "Cultural" },
    ],
  },
  {
    id: "creative",
    label: "Creative",
    heading: "Creative Clubs",
    tint: "a",
    color: "green",
    clubs: [{ slug: "photography", percent: 30, barColor: "green" }],
  },
  {
    id: "community",
    label: "Community",
    heading: "Community & Sports Clubs",
    tint: "b",
    color: "blue",
    clubs: [
      { slug: "volunteering", percent: 63 },
      { slug: "sports", percent: 100, barColor: "green" },
    ],
  },
];

function Spotlight() {
  return (
    <section className="spotlight-section">
      <div className="spotlight-heading">
        <span className="section-label">Trending This Semester</span>
        <h2>Popular Clubs</h2>
      </div>

      <div className="spotlight-wrapper">
        <a href="#spot-1" className="scroll-arrow arrow-left" aria-label="Scroll to start">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </a>

        <div className="spotlight-row">
          {spotlightOrder.map((slug, index) => {
            const club = clubsBySlug[slug];
            const content = (
              <>
                <img src={club.image} alt={club.name} />
                <h3>{club.name}</h3>
                <span>{club.members}+ members</span>
              </>
            );

            return slug === "robotics" ? (
              <Link to="/club-detail" className="spotlight-card" id="spot-1" key={slug}>
                {content}
              </Link>
            ) : (
              <a href={`#${slug}`} className="spotlight-card" id={`spot-${index + 1}`} key={slug}>
                {content}
              </a>
            );
          })}
        </div>

        <a href="#spot-8" className="scroll-arrow arrow-right" aria-label="Scroll to end">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </a>
      </div>
    </section>
  );
}

function ClubCard({ slug, percent, barColor, tag }) {
  const club = clubsBySlug[slug];
  const barClass = barColor
    ? `member-bar-fill member-bar-fill-${barColor}`
    : "member-bar-fill";

  return (
    <div className="club-page-card" id={slug}>
      <span className="club-tag">{tag ?? club.category}</span>
      <img src={club.image} alt={club.name} />
      <h3>{club.name}</h3>
      <p>{club.description}</p>

      {slug === "robotics" ? (
        <Link to="/club-detail" className="btn-enroll">View Details</Link>
      ) : (
        <a href="#" className="btn-enroll">Enroll Now</a>
      )}

      <div className="member-bar-wrap">
        <div className="member-bar-label">
          <span>{club.members}+ members</span>
          <span>{percent}%</span>
        </div>
        <div className="member-bar-track">
          <div className={barClass} style={{ width: `${percent}%` }} />
        </div>
      </div>
    </div>
  );
}

export default function ClubsPage() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    }
  }, [hash]);

  return (
    <main className="grid-bg">
      <header className="events-page-hero">
        <span className="section-label">Find Your People</span>
        <h1 className="events-page-heading">
          Every Club.<br />
          One Place.
        </h1>
        <p className="events-page-sub">
          From robotics to dance to debate — browse every club on campus and
          find where you belong.
        </p>

        <div className="category-chips">
          {categories.map(({ id, label }) => (
            <a href={`#${id}`} className="chip-link" key={id}>{label}</a>
          ))}
        </div>
      </header>

      <div className="page-stat-strip">
        <span className="page-stat-pill"><strong>10</strong> Active Clubs</span>
        <span className="page-stat-pill"><strong>4</strong> Categories</span>
        <span className="page-stat-pill"><strong>1,000+</strong> Members</span>
      </div>

      <Spotlight />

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
            <h2>{category.heading}</h2>
          </div>

          <div className="category-grid">
            {category.clubs.map(({ slug, percent, barColor, tag }) => (
              <ClubCard
                key={slug}
                slug={slug}
                percent={percent}
                barColor={barColor}
                tag={tag}
              />
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}