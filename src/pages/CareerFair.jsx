import { useState } from "react";

import {
  Briefcase,
  CalendarBlank,
  MapPin,
  CurrencyDollar,
  CaretRight,
  CaretDown,
  CaretUp,
} from "@phosphor-icons/react";

import "../styles/CareerFair.css";

const jobs = [
  {
    id: 1,
    title: "Community Care Associate",
    subtitle: "Nursing Home",
    salary: "From $1,800/month",
    extra: "Shift work required",
    intro:
      "As a Community Care Associate, you will be part of our care team supporting residents in their daily living and helping them remain comfortable, safe and well cared for.",
    duties: [
      "Provide assistance with residents’ activities of daily living, including personal care and mobility support.",
      "Support residents during mealtimes, including assistance with feeding where required.",
      "Attend to residents’ personal and toileting needs while maintaining their privacy, dignity and comfort.",
      "Assist residents with mobility, transfers and movement, ensuring their safety and comfort.",
      "Observe residents’ general well-being and report any concerns or changes to the nursing team.",
      "Help maintain a clean, safe, comfortable and welcoming living environment for residents.",
      "Support residents in their daily routines, activities and social interactions.",
      "Accompany residents for medical appointments at clinics and hospitals, providing support and reassurance throughout the journey.",
      "Work closely with nurses and other care team members to provide safe and quality care.",
      "Perform other related duties as assigned.",
    ],
  },

  {
    id: 2,
    title: "Therapy Aide",
    salary: "From $1,800/month",
    intro:
      "As a Therapy Aide, you will work alongside our therapists to support residents in the Nursing Home and clients in the community in their rehabilitation journey, helping them maintain their mobility, independence and overall well-being.",
    duties: [
      "Support residents and clients before, during and after therapy and rehabilitation sessions, under the guidance of therapists.",
      "Assist and accompany residents and clients safely to and from therapy sessions and activities.",
      "Support residents and clients during exercises, mobility training and therapeutic activities, promoting their safety, confidence and participation.",
      "Observe their responses during therapy activities and report any concerns or changes to the therapist.",
      "Prepare therapy equipment, exercise stations and materials to support the smooth running of therapy sessions.",
      "Maintain a safe, clean and welcoming therapy environment, including cleaning and disinfecting equipment after use.",
      "Provide basic administrative and documentation support, including data entry and filing.",
      "Work closely with therapists and other care team members to support rehabilitation goals, independence and overall well-being.",
      "Perform other related duties as assigned in support of therapy services.",
    ],
  },

  {
    id: 3,
    title: "Community Care Associate",
    subtitle: "Community-Based",
    salary: "From $1,800/month",
    intro:
      "As a Community Care Associate, you will support seniors across our centre-based and community services, helping them stay active, safe and well while supporting their daily needs and overall well-being.",
    duties: [
      "Support clients attending our centre-based services, including assisting with their daily routines, activities and programmes.",
      "Assist clients with mobility, transfers and movement where required, promoting their safety, comfort and independence.",
      "Support clients during mealtimes and other daily activities, providing assistance where required.",
      "Engage and interact with clients, encouraging their participation in activities and social interaction.",
      "Observe clients’ general well-being and promptly report any concerns or unusual observations to the care team.",
      "Support the preparation, packing and delivery of meals to clients in accordance with food safety, hygiene and service requirements.",
      "Ensure meals are accurately packed and labelled according to clients’ individual needs and special dietary requirements before delivery.",
      "Accompany and support clients to and from medical appointments, helping to make their journey safe and comfortable.",
      "Assist with communication and coordination with healthcare professionals, clients and caregivers during medical appointments.",
      "Help maintain a safe, clean and welcoming environment for clients attending centre-based services.",
      "Maintain accurate and timely service records and documentation to support continuity of care.",
      "Work closely with colleagues and other care team members to support clients’ safety, independence and overall well-being.",
      "Perform other related duties as assigned in support of community care services.",
    ],
  },

  {
    id: 4,
    title: "Administrative Assistant",
    salary: "From $1,800/month",
    intro:
      "As an Administrative Assistant, you will provide essential administrative support to the team and contribute to the smooth and efficient day-to-day operations of the organisation.",
    duties: [
      "Provide general administrative and clerical support to departments and team members.",
      "Handle incoming calls, enquiries and correspondence professionally and direct them to the appropriate person or department.",
      "Maintain accurate and organised electronic and physical records and filing systems.",
      "Assist with the preparation, coordination and organisation of documents and other administrative matters.",
      "Monitor office supplies and coordinate replenishment to support smooth daily operations.",
      "Work closely with colleagues across departments to provide timely administrative support where required.",
      "Assist with other related administrative duties as assigned to support the organisation’s operations.",
    ],
  },
];

function JobCard({ job }) {
  const [open, setOpen] = useState(false);

  return (
    <article className="ite-career-job-card">
      <div className="ite-career-job-card-top">
        <div className="ite-career-job-icon">
          <Briefcase size={30} weight="fill" />
        </div>
      </div>

      <div className="ite-career-job-heading">
        <h3>{job.title}</h3>

        {job.subtitle && (
          <span className="ite-career-job-subtitle">
            {job.subtitle}
          </span>
        )}
      </div>

      <div className="ite-career-job-meta">
        <div className="ite-career-salary">
          <CurrencyDollar size={20} weight="bold" />

          <strong>
            {job.salary}
          </strong>
        </div>

        {job.extra && (
          <div className="ite-career-extra">
            {job.extra}
          </div>
        )}
      </div>

      <button
        type="button"
        className={`ite-career-toggle ${
          open ? "ite-career-toggle-open" : ""
        }`}
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
      >
        <span>
          {open ? "Hide Job Details" : "View Job Details"}
        </span>

        {open ? (
          <CaretUp size={18} weight="bold" />
        ) : (
          <CaretDown size={18} weight="bold" />
        )}
      </button>

      <div
        className={`ite-career-details ${
          open ? "ite-career-details-open" : ""
        }`}
      >
        <div className="ite-career-details-inner">
          <h4 className="ite-career-responsibility-title">
            Key Responsibilities
          </h4>

          <ul className="ite-career-duty-list">
            {job.duties.map((duty, index) => (
              <li key={index}>
                <CaretRight
                  size={15}
                  weight="bold"
                />

                <span>
                  {duty}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}

export default function CareerFair() {
  return (
    <main className="ite-career-page">
{/* =====================================
    HERO
====================================== */}

<section className="ite-career-hero">
  <div className="ite-career-hero-content">

    <span className="ite-career-tag">
      We're Hiring
    </span>

    <h1>
      Join SWAMI Home
    </h1>

    <p className="ite-career-hero-text">
      Explore career opportunities with Sunshine Welfare Action Mission
      at the ITE Homecoming & Career Fair 2026.
    </p>

    <div className="ite-career-event-details">

      <div className="ite-career-event-item">
        <CalendarBlank
          size={22}
          weight="fill"
        />

        <span>
          7 October 2026
        </span>
      </div>

      <div className="ite-career-event-item">
        <MapPin
          size={22}
          weight="fill"
        />

        <span>
          ITE Homecoming & Career Fair 2026
        </span>
      </div>

    </div>

    {/* REGISTER BUTTON */}

    <div className="ite-career-hero-action">

      <a
        href="https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=EIz4CdkLo0eFt322uLmt1dzqM2OLuQ1PhmbRZL4bc09UOE5TVUk4UlpKWlU1VFYxSFVEU0NCSjEyVy4u"
        target="_blank"
        rel="noopener noreferrer"
        className="ite-career-hero-register"
      >
        Register Your Interest
        <CaretRight
          size={18}
          weight="bold"
        />
      </a>

      {/* <span className="ite-career-hero-action-text">
        Interested in a position? Let us know.
      </span> */}

    </div>

  </div>
</section>


      {/* =====================================
          JOBS
      ====================================== */}

      <section className="ite-career-jobs-section">

        <div className="ite-career-container">

          <div className="ite-career-section-heading">

            <span className="ite-career-eyebrow">
              Career Opportunities
            </span>

            <h2>
              Positions Available
            </h2>

            <p>
              Be part of a team dedicated to providing care and support to
              seniors and the community.
            </p>

          </div>


          <div className="ite-career-job-grid">

            {jobs.map((job) => (
              <JobCard
                key={job.id}
                job={job}
              />
            ))}

          </div>

        </div>

      </section>


 {/* =====================================
    CTA
====================================== */}

<section className="ite-career-cta">
  <div className="ite-career-container ite-career-cta-inner">

    <span className="ite-career-cta-eyebrow">
      Interested in joining us?
    </span>

    <h2>
      Start Your Career With SWAMI Home
    </h2>

    <p>
      Interested in one of the available positions?
      Register your interest with us by completing the form below.
    </p>

    <a
      href="https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=EIz4CdkLo0eFt322uLmt1dzqM2OLuQ1PhmbRZL4bc09UOE5TVUk4UlpKWlU1VFYxSFVEU0NCSjEyVy4u"
      target="_blank"
      rel="noopener noreferrer"
      className="ite-career-register-button"
    >
      Register Your Interest
    </a>

    <p className="ite-career-organisation">
      Sunshine Welfare Action Mission (SWAMI Home)
    </p>

  </div>
</section>

    </main>
  );
}