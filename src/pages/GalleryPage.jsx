import { useState } from "react";
import Gallery from "../components/Gallery.jsx";
import { Container } from "react-bootstrap";
import {
  CameraIcon,
  CalendarBlankIcon,
  HeartIcon,
  UsersThreeIcon,
  TreeIcon,
  SquaresFourIcon,
} from "@phosphor-icons/react";

import "../styles/GalleryPage.css";

// ========================================
// Horse Therapy Images
// ========================================

import horse1 from "../assets/horse/1.jpg";
import horse2 from "../assets/horse/2.jpg";
import horse3 from "../assets/horse/3.jpg";
import horse4 from "../assets/horse/4.jpg";
import horse6 from "../assets/horse/6.jpg";
import horse7 from "../assets/horse/7.jpg";
import horse8 from "../assets/horse/8.jpg";
import horse9 from "../assets/horse/9.jpg";
import horse11 from "../assets/horse/11.jpg";
import horse13 from "../assets/horse/13.jpg";
import horse14 from "../assets/horse/14.jpg";
import horse16 from "../assets/horse/16.jpg";

// ========================================
// Birthday Celebration Images
// ========================================

import birthday1 from "../assets/birthday/1.jpg";
import birthday2 from "../assets/birthday/2.jpg";
import birthday3 from "../assets/birthday/3.jpg";
import birthday4 from "../assets/birthday/4.jpg";

// ========================================
// Paintography Images
// ========================================

import paintography1 from "../assets/paintography/1.jpg";
import paintography2 from "../assets/paintography/2.jpg";
import paintography3 from "../assets/paintography/3.jpg";
import paintography4 from "../assets/paintography/4.jpg";
import paintography5 from "../assets/paintography/5.jpg";
import paintography6 from "../assets/paintography/6.jpg";
import paintography7 from "../assets/paintography/7.jpg";

// ========================================
// Gallery Categories
// ========================================

const categories = [
  { name: "All", icon: SquaresFourIcon },
  { name: "Events", icon: CalendarBlankIcon },
  { name: "Activities", icon: HeartIcon },
  { name: "Celebrations", icon: UsersThreeIcon },
  { name: "Outings", icon: TreeIcon },
];

// ========================================
// Event Collections
// ========================================

const events = [
  // Paintography Activity
  {
    id: 3,
    title: "Paintography by Charlie Lim",
    date: "December 2026",
    category: "Activities",
    description:
      "Our residents explored the art of photography through Paintography by Charlie Lim, using their SG Culture Pass to enjoy a meaningful and creative experience.",
    images: [
      { src: paintography1, alt: "Paintography Activity 1" },
      { src: paintography2, alt: "Paintography Activity 2" },
      { src: paintography3, alt: "Paintography Activity 3" },
      { src: paintography4, alt: "Paintography Activity 4" },
      { src: paintography5, alt: "Paintography Activity 5" },
      { src: paintography6, alt: "Paintography Activity 6" },
      { src: paintography7, alt: "Paintography Activity 7" },
    ],
  },

  // Birthday Celebration
  {
    id: 2,
    title: "Mr. Rajiv's 80th Birthday Celebration",
    date: "25 November 2026",
    category: "Celebrations",
    description:
      "A joyful celebration filled with birthday songs, warm wishes and a delightful McDonald's treat shared with our residents.",
    images: [
      { src: birthday1, alt: "Birthday Celebration 1" },
      { src: birthday2, alt: "Birthday Celebration 2" },
      { src: birthday3, alt: "Birthday Celebration 3" },
      { src: birthday4, alt: "Birthday Celebration 4" },
    ],
  },

  // Horse Therapy
  {
    id: 1,
    title: "Horse Therapy by EQUAL",
    date: "September 2025",
    category: "Activities",
    description:
      "Bringing smiles and comfort through the healing bond between humans and horses.",
    images: [
      { src: horse1, alt: "Horse Visitation 1" },
      { src: horse2, alt: "Horse Visitation 2" },
      { src: horse3, alt: "Horse Visitation 3" },
      { src: horse4, alt: "Horse Visitation 4" },
      { src: horse6, alt: "Horse Visitation 6" },
      { src: horse7, alt: "Horse Visitation 7" },
      { src: horse8, alt: "Horse Visitation 8" },
      { src: horse9, alt: "Horse Visitation 9" },
      { src: horse11, alt: "Horse Visitation 11" },
      { src: horse13, alt: "Horse Visitation 13" },
      { src: horse14, alt: "Horse Visitation 14" },
      { src: horse16, alt: "Horse Visitation 16" },
    ],
  },
];

// ========================================
// Gallery Page
// ========================================

function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredEvents = events.filter(
    (event) =>
      activeCategory === "All" ||
      event.category === activeCategory
  );

  return (
    <div className="event-gallery-page">

      {/* Gallery Hero */}
      <section className="gallery-hero">
        <div className="gallery-decoration decoration-left" />
        <div className="gallery-decoration decoration-right" />

        <Container className="gallery-hero-content">
          <div className="gallery-heading">
            <CameraIcon size={52} weight="light" />
            <h1>Our Photo Gallery</h1>
          </div>

          <div className="gallery-heading-divider" />

          <p>
            Celebrating moments, activities and special events
            <br className="d-none d-md-block" />
            {" "}in the lives of our residents.
          </p>
        </Container>

        {/* Decorative Wave */}
        <svg
          className="gallery-wave"
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            fill="#f3c5cc"
            d="M0,20 C300,100 450,0 720,45 C1000,100 1200,50 1440,0 L1440,100 L0,100 Z"
          />

          <path
            fill="#fffcfa"
            d="M0,65 C300,10 450,100 750,70 C1050,30 1200,100 1440,40 L1440,100 L0,100 Z"
          />
        </svg>
      </section>

      <Container>

        {/* Category Filters */}
        <div className="gallery-filters">
          {categories.map(({ name, icon: Icon }) => (
            <button
              key={name}
              type="button"
              className={`gallery-filter-btn ${
                activeCategory === name ? "active" : ""
              }`}
              onClick={() => setActiveCategory(name)}
              aria-pressed={activeCategory === name}
            >
              <Icon size={22} weight="regular" />
              <span>{name}</span>
            </button>
          ))}
        </div>

        {/* Event Galleries */}
        {filteredEvents.length > 0 ? (
          filteredEvents.map((event) => (
            <section
              key={event.id}
              className="gallery-event-section"
            >
              {/* Event Information */}
              <div className="gallery-event-header">

                <span className="gallery-event-category">
                  {event.category}
                </span>

                <h2>{event.title}</h2>

                <div className="gallery-event-date">
                  <CalendarBlankIcon size={18} />
                  <span>{event.date}</span>
                </div>

                <p>{event.description}</p>
              </div>

              {/* Event Photos */}
              <Gallery images={event.images} />
            </section>
          ))
        ) : (
          /* Empty Category */
          <div className="gallery-empty">
            <CameraIcon size={48} weight="light" />
            <h3>No events to display</h3>
            <p>More memorable moments coming soon.</p>
          </div>
        )}

      </Container>
    </div>
  );
}

export default GalleryPage;