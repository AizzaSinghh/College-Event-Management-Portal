import { Link } from "react-router-dom";

const terms = [
  {
    heading: "Acceptance of Terms",
    text: "By creating an account on CampusPulse, you agree to these Terms & Conditions. If you do not agree, please do not register for an account or use the portal.",
  },
  {
    heading: "Eligibility",
    text: "CampusPulse is intended for currently enrolled students, faculty, and recognized clubs of the college. You must use a valid college email address to register.",
  },
  {
    heading: "Account Responsibility",
    text: "You are responsible for maintaining the confidentiality of your account and password. Any activity that occurs under your account is your responsibility.",
  },
  {
    heading: "Event Registrations",
    text: "Registering for an event through CampusPulse does not guarantee a seat if the event has limited capacity. Event organizers reserve the right to cancel or reschedule events, and CampusPulse will make reasonable efforts to notify registered students of any changes.",
  },
  {
    heading: "Club Enrollment",
    text: "Enrolling in a club through the portal expresses your interest to that club's organizers. Final membership confirmation is at the discretion of individual club leadership.",
  },
  {
    heading: "Code of Conduct",
    text: "Users are expected to engage respectfully with the platform and with fellow students. CampusPulse reserves the right to suspend accounts found violating college policies or engaging in harassment, spam, or fraudulent registrations.",
  },
  {
    heading: "Changes to These Terms",
    text: "These terms may be updated from time to time as the platform evolves. Continued use of CampusPulse after changes are posted constitutes acceptance of the revised terms.",
  },
];

export default function TermsPage() {
  return (
    <main>
      <header className="legal-hero">
        <span className="section-label">Legal</span>
        <h1 className="legal-heading">Terms &amp; Conditions</h1>
        <p className="legal-updated">Last updated: August 2026</p>
      </header>

      <section className="legal-content">
        {terms.map(({ heading, text }, index) => (
          <div className="legal-block" key={heading}>
            <h2>{index + 1}. {heading}</h2>
            <p>{text}</p>
          </div>
        ))}

        <div className="legal-block">
          <h2>8. Contact</h2>
          <p>
            Questions about these terms can be directed to the Student Activity Cell via the{" "}
            <Link to="/contact" className="inline-link">Contact Us</Link> page.
          </p>
        </div>
      </section>
    </main>
  );
}