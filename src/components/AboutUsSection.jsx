
const AboutUsSection = () => (
  <section className="about-us-section">
    <div className="about-us-intro">
      <h2>Welcome to Swami Home!</h2>

      <p>
        Founded in 1986 by a group of devoted individuals in Singapore, Swami
        Home was established with a heartfelt desire to give back to society. It
        has grown into a trusted and caring home for the elderly, committed to
        serving all with love and respect, regardless of race or religion.
      </p>
    </div>

    <div className="about-us-welcome-wave">
      <svg
        viewBox="0 0 400 40"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          fill="#EBD5DF"
          opacity="0.7"
          d="M0,20 C140,-20 240,65 400,5 L400,40 L0,40 Z"
        />
        <path
          fill="#F6E9F0"
          d="M0,30 C140,0 240,55 400,20 L400,40 L0,40 Z"
        />
      </svg>
    </div>
  </section>
);

export default AboutUsSection;
