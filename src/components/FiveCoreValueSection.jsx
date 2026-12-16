
import { Container } from "react-bootstrap";

import {
  ScalesIcon,
  HandHeartIcon,
  BirdIcon,
  HeartIcon,
  FlowerLotusIcon,
} from "@phosphor-icons/react";

const coreValues = [
  {
    title: "Truth",
    icon: <ScalesIcon size={40} weight="duotone" />,
    description:
      "Upholding honesty, integrity, and authenticity in every aspect of life.",
  },
  {
    title: "Right Conduct",
    icon: <HandHeartIcon size={40} weight="duotone" />,
    description:
      "Practicing ethical behavior, responsibility, and moral values.",
  },
  {
    title: "Peace",
    icon: <BirdIcon size={40} weight="duotone" />,
    description:
      "Cultivating inner calm, harmony, and tranquility in thoughts and actions.",
  },
  {
    title: "Love",
    icon: <HeartIcon size={40} weight="duotone" />,
    description:
      "Expressing compassion, kindness, and selflessness towards all beings.",
  },
  {
    title: "Non Violence",
    icon: <FlowerLotusIcon size={40} weight="duotone" />,
    description:
      "Promoting respect, understanding, and non-harm towards all living things.",
  },
];

const FiveCoreValueSection = () => (
  <section className="core-values-section">
    <Container fluid className="core-values-container">
      <div className="core-values-heading">
        <h2>Our Five Core Values</h2>

        <div className="core-values-decoration" aria-hidden="true">
          <span />
          <FlowerLotusIcon size={28} weight="light" />
          <span />
        </div>
      </div>

      <div className="core-values-grid">
        {coreValues.map((value) => (
          <article key={value.title} className="core-value-card">
            <div className="core-value-icon" aria-hidden="true">
              {value.icon}
            </div>

            <h3>{value.title}</h3>

            <p>{value.description}</p>
          </article>
        ))}
      </div>
    </Container>
  </section>
);

export default FiveCoreValueSection;
