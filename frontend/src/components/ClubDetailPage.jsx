import { Link } from "react-router-dom";
import roboticsImage from "../../../images/club-1.jpg";

const activities = [
  "Weekly hands-on build sessions in the robotics lab",
  "Workshops on Arduino, sensors, and basic mechanical design",
  "Team-based projects leading up to national competitions",
  "Access to the club's tools, components, and 3D printer",
];

const schedule = [
  {
    day: "Tuesdays",
    description: "5:00 PM — General build session, Robotics Lab",
  },
  {
    day: "Fridays",
    description: "4:00 PM — Beginner workshop (open to all years)",
  },
  {
    day: "Monthly",
    description: "Last Saturday — Progress showcase & demo day",
  },
];

const achievements = [
  "2nd place, National Robotics Championship, 2025",
  "Best Innovation Award, TechFest Circuit, 2024",
  "Finalist, Inter-College Robotics League, 2023 & 2024",
];

const clubFacts = [
  {
    label: "120+ members",
    icon: (
      <>
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
      </>
    ),
  },
  {
    label: "Founded 2019",
    icon: (
      <>
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <path d="M16 2v4M8 2v4M3 10h18" />
      </>
    ),
  },
  {
    label: "Robotics Lab, Block D",
    icon: (
      <>
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
        <circle cx="12" cy="10" r="3" />
      </>
    ),
  },
  {
    label: "robotics@campuspulse.edu",
    icon: (
      <>
        <path d="M22 6l-10 7L2 6" />
        <path d="M2 6h20v12H2z" />
      </>
    ),
  },
];

export default function ClubDetailPage() {
  return (
    <main className="grid-bg">
      <header className="detail-banner">
        <img src={roboticsImage} alt="Robotics Club members working on a bot" />
        <div className="detail-banner-overlay">
          <span className="category-tag category-tag-blue">Technical</span>
          <h1>Robotics Club</h1>
        </div>
      </header>

      <div className="detail-layout">
        <div className="detail-main">
          <section className="detail-section">
            <h2>About the Club</h2>
            <p>
              The Robotics Club has been building, breaking, and rebuilding
              since 2019. From line-following bots for first-years to full
              autonomous rovers for national competitions, we cover every level
              of robotics — no prior experience required to join.
            </p>
            <p>
              We compete at inter-college tech fests throughout the year and
              run a peer-mentorship system where senior members teach juniors
              the electronics, coding, and mechanical design skills needed to
              build a working robot from scratch.
            </p>
          </section>

          <section className="detail-section">
            <h2>What You'll Do</h2>
            <ul className="detail-list">
              {activities.map((activity) => (
                <li key={activity}>{activity}</li>
              ))}
            </ul>
          </section>

          <section className="detail-section">
            <h2>Meeting Schedule</h2>
            <div className="schedule-list">
              {schedule.map(({ day, description }) => (
                <div className="schedule-item" key={day}>
                  <span className="schedule-time">{day}</span>
                  <span className="schedule-desc">{description}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="detail-section">
            <h2>Achievements</h2>
            <ul className="detail-list">
              {achievements.map((achievement) => (
                <li key={achievement}>{achievement}</li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="detail-sidebar">
          <div className="detail-sidebar-card">
            {clubFacts.map(({ label, icon }) => (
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

            <Link to="/signup" className="btn-pill detail-register-btn">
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
              Enroll Now
            </Link>
          </div>
        </aside>
      </div>
    </main>
  );
}