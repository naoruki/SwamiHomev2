import CommitteeCards from "./CommitteeInfo";
import "../styles/OrgSection.css";

const OrgSection = () => (
  <div className="container management-page">
    <section className="management-hero">
      <div className="management-hero-content">
        <h1>Management Committee</h1>

        <p>
          Guided by compassion, committed to service.
        </p>

        <div className="management-hero-line" />
      </div>
    </section>

    <CommitteeCards />
  </div>
);

export default OrgSection;