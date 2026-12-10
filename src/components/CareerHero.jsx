import { Container } from "react-bootstrap";
import staffPhoto from "../assets/careers-team.png";
import "../styles/CareerHero.css";

const CareerHero = () => {
  return (
    <Container fluid className="career-banner px-0">

      {/* Left Content */}
      <div className="career-banner-content">

        <span className="career-banner-label">
          CAREERS AT SWAMI HOME
        </span>

        <h1 className="career-banner-title">
          Love All,<br />
          Serve All.
        </h1>

        <h2 className="career-banner-subtitle">
          A Place to Grow, Care &amp; Belong.
        </h2>

        <p>
          Join a compassionate team united by a shared purpose.
          Build a meaningful career, create lasting connections
          and make a difference in the lives of others.
        </p>

        <div className="career-banner-actions">
          <a href="#job-listing" className="career-opening-btn">
            Explore Career Opportunities →
          </a>

          <a href="#life-at-swami" className="career-life-btn">
            Life at SWAMI Home
          </a>
        </div>

        {/* Heart Decoration */}
        <svg
          className="career-banner-heart"
          viewBox="0 0 300 100"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M0 85 C60 85 100 40 150 65
               C180 85 220 20 195 20
               C180 20 175 35 175 35
               C160 5 135 20 145 45
               C165 85 240 95 300 50"
            stroke="#ec6695"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>

      </div>

      {/* Right - Original Photograph */}
      <div className="career-banner-photo">
        <img
          src={staffPhoto}
          alt="SWAMI Home team at the Garden of Joy"
        />

        {/* Curved transition */}
        <svg
          className="career-banner-curve"
          viewBox="0 0 120 600"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 0 H110
               C-100 200 170 380 50 600
               H0 Z"
            fill="#fff0f5"
          />
        </svg>
      </div>

      {/* Bottom Waves */}
      <svg
        className="career-banner-wave"
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 30 Q360 120 720 50
             T1440 30 V100 H0Z"
          fill="#f8c4d9"
        />
        <path
          d="M0 65 Q360 0 720 65
             T1440 45 V100 H0Z"
          fill="#ffffff"
        />
      </svg>

    </Container>
  );
};

export default CareerHero;
