import { Navbar, Nav, NavDropdown, Container } from "react-bootstrap";
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  InstagramLogoIcon,
  FacebookLogoIcon,
} from "@phosphor-icons/react";

import Logo from "../assets/logo.png";
import HoverNavDropdown from "./HoverNavDropdown";
import "../styles/DropdownHover.css";

const navigation = [
  {
    title: "About Us",
    id: "about-dropdown",
    items: [
      ["About Us", "/about-us"],
      ["Our Journey", "/about-us/#our-journey"],
      ["Our Founder", "/founder"],
      ["Organization Structure", "/organization"],
      ["Management Committee", "/management-committee"],
      ["Annual Report", "/annual-report"],
      ["Privacy Policy", "/Privacy-Policy"],
    ],
  },
  {
    title: "Services",
    id: "services-dropdown",
    items: [
      ["Residential Services", "/residential-services"],
      ["Day Care Services", "/daycare-services"],
      ["Home-Care Services", "/home-based-services"],
      ["Therapy Services", "/therapy"],
    ],
  },
  {
    title: "Community Life",
    id: "community-dropdown",
    items: [
      ["Activities & Programs", "/Activities"],
      ["Awards & Recognitions", "/awards"],
      ["Events & Highlights", "/events-highlights"],
    ],
  },
  {
    title: "Media",
    id: "media-dropdown",
    items: [
      ["What's happening", "/events-notices"],
      ["Photo Gallery", "/gallery"],
      ["Publications", "/publications"],
    ],
  },
  {
    title: "Get Involved",
    id: "careers-dropdown",
    items: [
      ["Careers", "/career"],
      ["Donate", "/donate"],
      ["Volunteer", "/volunteer"],
      ["Meal on Wheels Volunteer", "/meal-delivery-volunteers"],
      ["Tender", "/tender"],
    ],
  },
  {
    title: "Community Resources",
    id: "community-resources-dropdown",
    items: [
      ["Information & Resources", "/community-resources"],
    ],
  },
];

function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <Navbar
      expand="lg"
      id="fullscreen-navbar"
      className={`d-none d-lg-flex sticky-navbar fullscreen-navbar ${
        scrolled ? "scrolled" : ""
      }`}
    >
      <Container fluid className="navbar-wrapper">

        {/* Brand and social media */}
        <div className="navbar-top">

          <Navbar.Brand as={Link} to="/" className="swami-brand">
            <img
              src={Logo}
              alt="SWAMI Home"
              className="swami-logo"
            />

            <div className="brand-divider" />

            <div className="swami-brand-name">
              SUNSHINE WELFARE ACTION MISSION
            </div>
          </Navbar.Brand>

          <div className="navbar-actions">

            <a
              href="https://www.facebook.com/profile.php?id=61552785959134"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link facebook-link"
              aria-label="Facebook"
            >
              <FacebookLogoIcon size={23} weight="fill" />
            </a>

            <a
              href="https://www.instagram.com/savvysilverstars/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link instagram-link"
              aria-label="Instagram"
            >
              <InstagramLogoIcon size={23} weight="fill" />
            </a>

            <Link to="/donate" className="navbar-donate">
              Donate Now
            </Link>

          </div>
        </div>

        {/* Main navigation */}
        <div className="navbar-bottom">

          <Nav className="main-navigation">

            {navigation.map((menu) => {
              const isActive = menu.items.some(
                ([, path]) =>
                  path.split("#")[0].replace(/\/$/, "").toLowerCase() ===
                  location.pathname.replace(/\/$/, "").toLowerCase()
              );

              return (
                <div
                  key={menu.id}
                  className={`navigation-item ${
                    isActive ? "navigation-active" : ""
                  }`}
                >
                  <HoverNavDropdown
                    title={menu.title}
                    id={menu.id}
                  >
                    {menu.items.map(([label, path]) => (
                      <NavDropdown.Item
                        key={path}
                        as={Link}
                        to={path}
                      >
                        {label}
                      </NavDropdown.Item>
                    ))}
                  </HoverNavDropdown>
                </div>
              );
            })}

            <Nav.Link
              as={NavLink}
              to="/contact-us"
              className="contact-navigation"
            >
              Contact Us
            </Nav.Link>

          </Nav>

        </div>

      </Container>
    </Navbar>
  );
}

export default NavBar;