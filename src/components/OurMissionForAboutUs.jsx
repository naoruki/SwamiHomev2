
import "../styles/VisionMission.css";

const OurMissionCards = ({ slides }) => {
  return (
    <section className="custom-card-container">
      <div className="custom-card-grid">
        {slides.map((slide, index) => (
          <article className="custom-card" key={index}>
            <div className="custom-card-content">
              <div className="custom-card-icon" aria-hidden="true">
                {slide.icon}
              </div>

              <h2>{slide.heading}</h2>

              <div className="custom-card-divider" />

              <p className="slide-text">{slide.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default OurMissionCards;
