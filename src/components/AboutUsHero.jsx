
import { Container } from "react-bootstrap";
import { FlowerLotusIcon } from "@phosphor-icons/react";

const AboutUsHero = () => (
  <section className="about-us-hero">
    <Container fluid className="about-us-container">

      {/* Hero Photograph */}
      <div className="about-us-photo">

        {/* Responsive Curved Wave */}
        <div className="about-us-wave">
          <svg
            viewBox="0 0 1440 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              fill="#EBD5DF"
              d="M0,35 C360,-20 720,120 1440,15 L1440,100 L0,100 Z"
            />

            <path
              fill="#FCF7F3"
              d="M0,47 C360,-8 720,132 1440,27 L1440,100 L0,100 Z"
            />
          </svg>
        </div>

      </div>

      {/* About Us Heading */}
      <div className="about-us-text-box">
        <h1>About Us</h1>

        <div
          className="about-us-decoration"
          aria-hidden="true"
        >
          <span />
          <FlowerLotusIcon size={32} weight="light" />
          <span />
        </div>
      </div>

    </Container>
  </section>
);

export default AboutUsHero;
