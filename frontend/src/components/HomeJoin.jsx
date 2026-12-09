import communityImage from "../../../images/community.jpg";

export default function HomeJoin() {
  return (
    <section className="join-section">
      <div className="join-text">
        <span className="section-label">Get Involved</span>

        <h2>
          Become A<br />
          Campus Insider.
        </h2>

        <p className="join-lead">
          This is where the overwhelmed become confident, the confused get
          clarity, and the fest-obsessed find their people.
        </p>

        <p className="join-body">
          A space where you can ask questions without judgement, connect with
          seniors who've been there, and never miss a deadline or a fest again.
        </p>

        <p className="join-cta-line">Ready to stop navigating campus alone?</p>

        <a href="./signup" className="btn-mini">
          Join CampusPulse — It's Free
        </a>
      </div>

      <div className="join-photo">
        <img src={communityImage} alt="Students gathered at a campus event" />
      </div>
    </section>
  );
}