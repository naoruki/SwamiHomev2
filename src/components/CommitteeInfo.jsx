import { UserIcon } from "@phosphor-icons/react";
import "../styles/CommitteeCards.css";

const committeeMembers = [
  { name: "Yap Boon Phye", role: "President" },
  { name: "Tan Ngian Kwang", role: "Honorary Secretary" },
  { name: "Kenny Tan", role: "Honorary Treasurer" },
  { name: "Wendy Boon", role: "Committee Member" },
  { name: "Ramon Quek", role: "Committee Member" },
  { name: "R Munggam", role: "Committee Member" },
  { name: "K. Ravintheran", role: "Committee Member" },
  { name: "Anthony Bong", role: "Committee Member" },
  { name: "Vijay Das", role: "Committee Member" },
  { name: "Aurobind Yap", role: "Committee Member" },
  { name: "Govind Yap", role: "Committee Member" },
  { name: "Dylan Tham", role: "Committee Member" },
];

const staffAttendance = [
  { name: "Hans Goh", role: "Executive Director" },
  { name: "Lucas Seah", role: "Assistant Executive Director" },
  {
    name: "Chen Zhen Zhen",
    role: "Assistant Executive Director/Finance",
  },
];

const slugify = (text) =>
  text.toLowerCase().replace(/[^a-z0-9]+/g, "-");

const CommitteeCards = () => {
  const renderCards = (group) =>
    group.map((member) => {
      const isPresident = member.role === "President";

      const isHonorary = member.role.includes("Honorary");

      const uniqueClass = `card-${slugify(member.name)}`;

      return (
        <div
          key={member.name}
          className={`card-com ${uniqueClass}
            ${isPresident ? "president-card" : ""}
            ${isHonorary ? "honorary-card" : ""}`}
        >
          <div className="committee-icon">
            <UserIcon size={28} weight="regular" />
          </div>

          <h4 className="committee-name">
            {member.name}
          </h4>

          <p className="committee-role">
            {member.role}
          </p>
        </div>
      );
    });

  return (
    <div className="card-container-com">
      {/* Committee Members */}
      <section className="committee-members-section">
        <div className="committee-section-heading">
          <h2>Committee Members</h2>
          <span className="committee-heading-line" />
        </div>

        <div className="card-row-com committee-grid">
          {renderCards(committeeMembers)}
        </div>
      </section>

      {/* Staff In Attendance */}
      <section className="staff-attendance-section">
        <div className="committee-section-heading">
          <h2>Staff in Attendance</h2>
          <span className="committee-heading-line" />
        </div>

        <div className="card-row-com staff-grid">
          {renderCards(staffAttendance)}
        </div>
      </section>
    </div>
  );
};

export default CommitteeCards;