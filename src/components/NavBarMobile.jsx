import { Navbar, Container, Offcanvas } from "react-bootstrap";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { HashLink } from "react-router-hash-link";

import {
  FacebookLogoIcon,
  InstagramLogoIcon,
  ListIcon,
  CaretDownIcon,
  InfoIcon,
  HandHeartIcon,
  UsersIcon,
  ImagesIcon,
  HeartIcon,
  BookOpenIcon,
  PhoneIcon,
} from "@phosphor-icons/react";

import Logo from "../assets/logo.png";
import "../styles/MobileNavbar.css";

const navigation = [
  {
    title: "About Us",
    icon: InfoIcon,
    items: [
      ["About Us", "/about-us"],
      ["Our Journey", "/about-us#our-journey"],
      ["Our Founder", "/founder"],
      ["Organization Structure", "/organization"],
      ["Management Committee", "/management-committee"],
      ["Annual Report", "/annual-report"],
      ["Privacy Policy", "/Privacy-Policy"],
    ],
  },
  {
    title: "Services",
    icon: HandHeartIcon,
    groups: [
      {
        title: "Residential Services",
        path: "/residential-services",
        items: [
          ["Residential Care", "/residential-services/#residential-care"],
          ["Dementia Care", "/residential-services/#dementia-care"],
        ],
      },
      {
        title: "Day Care Services",
        path: "/daycare-services",
        items: [
          ["Dementia Day Centre", "/daycare-services/#Dementia-Day-Centre"],
          [
            "Day Rehabilitation Centre",
            "/daycare-services/#Day-Rehabilitation-Centre",
          ],
        ],
      },
      {
        title: "Home-Care Services",
        path: "/home-based-services",
        items: [
          [
            "Home Medical & Home Nursing Services",
            "/home-based-services/#home-medical",
          ],
          [
            "Home Help Services",
            "/home-based-services/#Home-Help-Services",
          ],
        ],
      },
      {
        title: "Therapy Services",
        path: "/therapy",
        items: [
          ["Occupational Therapy", "/therapy/#Occupational-Therapy"],
          ["Physiotherapy", "/therapy/#Physiotherapy"],
        ],
      },
    ],
  },
  {
    title: "Community Life",
    icon: UsersIcon,
    items: [
      ["Activities & Programs", "/activities"],
      ["Awards & Recognitions", "/awards"],
      ["Events & Highlights", "/events-highlights"],
    ],
  },
  {
    title: "Media",
    icon: ImagesIcon,
    items: [
      ["What's Happening", "/events-notices"],
      ["Photo Gallery", "/gallery"],
      ["Publications", "/publications"],
    ],
  },
  {
    title: "Get Involved",
    icon: HeartIcon,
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
    icon: BookOpenIcon,
    items: [
      ["Information & Resources", "/community-resources"],
    ],
  },
];

const normalizePath = (path) =>
  path.replace(/\/$/, "").toLowerCase();

function NavBarMobile() {
  const [showOffcanvas, setShowOffcanvas] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState("");
  const [openSubmenu, setOpenSubmenu] = useState("");

  const location = useLocation();

  const handleClose = () => setShowOffcanvas(false);

  const isActive = (path) => {
    const [pathname, hash] = path.split("#");

    return (
      normalizePath(location.pathname) === normalizePath(pathname) &&
      location.hash === (hash ? `#${hash}` : "")
    );
  };

  const isMenuActive = (menu) => {
    if (menu.groups) {
      return menu.groups.some(
        (group) =>
          normalizePath(location.pathname) ===
          normalizePath(group.path)
      );
    }

    return menu.items.some(
      ([, path]) =>
        normalizePath(location.pathname) ===
        normalizePath(path.split("#")[0])
    );
  };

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

  useEffect(() => {
    setShowOffcanvas(false);

    const currentMenu = navigation.find((menu) => {
      const paths = menu.groups
        ? menu.groups.map((group) => group.path)
        : menu.items.map(([, path]) => path.split("#")[0]);

      return paths.some(
        (path) =>
          normalizePath(path) === normalizePath(location.pathname)
      );
    });

    setOpenMenu(currentMenu?.title || "");

    const currentGroup = currentMenu?.groups?.find(
      (group) =>
        normalizePath(group.path) ===
        normalizePath(location.pathname)
    );

    setOpenSubmenu(currentGroup?.title || "");
  }, [location.pathname, location.hash]);

  const toggleMenu = (title) => {
    setOpenMenu((previous) =>
      previous === title ? "" : title
    );
  };

  const toggleSubmenu = (title) => {
    setOpenSubmenu((previous) =>
      previous === title ? "" : title
    );
  };

  const renderLink = ([label, path]) => {
    const active = isActive(path);

    const className = `mobile-sub-link ${
      active ? "active" : ""
    }`;

    if (path.includes("#")) {
      return (
        <HashLink
          key={path}
          smooth
          to={path}
          onClick={handleClose}
          className={className}
          aria-current={active ? "location" : undefined}
        >
          {label}
        </HashLink>
      );
    }

    return (
      <Link
        key={path}
        to={path}
        onClick={handleClose}
        className={className}
        aria-current={active ? "page" : undefined}
      >
        {label}
      </Link>
    );
  };

  return (
    <Navbar
      expand={false}
      id="mobile-navbar"
      className={`d-lg-none fixed-top mobile-navbar ${
        scrolled ? "scrolled" : ""
      }`}
    >
      <Container fluid className="mobile-navbar-container">

        {/* Mobile brand */}
        <Navbar.Brand
          as={Link}
          to="/"
          className="mobile-brand"
        >
          <img
            src={Logo}
            alt="SWAMI Home"
            className="mobile-logo"
          />

          <span className="mobile-brand-name">
            SUNSHINE WELFARE
            <br />
            ACTION MISSION
          </span>
        </Navbar.Brand>

        {/* Hamburger button */}
        <button
          type="button"
          className="mobile-menu-toggle"
          aria-label="Open navigation menu"
          aria-controls="offcanvasNavbar"
          aria-expanded={showOffcanvas}
          onClick={() => setShowOffcanvas(true)}
        >
          <ListIcon size={25} weight="bold" />
        </button>

        {/* Offcanvas menu */}
        <Navbar.Offcanvas
          show={showOffcanvas}
          onHide={handleClose}
          id="offcanvasNavbar"
          aria-labelledby="offcanvasNavbarLabel"
          placement="start"
          className="swami-mobile-offcanvas"
        >
          <Offcanvas.Header closeButton>
            <Link
              to="/"
              onClick={handleClose}
              className="mobile-drawer-brand"
            >
              <img src={Logo} alt="SWAMI Home" />

              <span id="offcanvasNavbarLabel">
                SUNSHINE WELFARE
                <br />
                ACTION MISSION
              </span>
            </Link>
          </Offcanvas.Header>

          <Offcanvas.Body>

            <div className="mobile-menu-label">
              EXPLORE SWAMI HOME
            </div>

            <nav
              className="mobile-navigation"
              aria-label="Mobile navigation"
            >
              {navigation.map((menu, index) => {
                const Icon = menu.icon;
                const expanded = openMenu === menu.title;
                const panelId = `mobile-menu-panel-${index}`;

                return (
                  <div
                    key={menu.title}
                    className="mobile-menu-section"
                  >
                    <button
                      type="button"
                      className={`mobile-menu-item ${
                        expanded || isMenuActive(menu)
                          ? "active"
                          : ""
                      }`}
                      onClick={() => toggleMenu(menu.title)}
                      aria-expanded={expanded}
                      aria-controls={panelId}
                    >
                      <Icon size={22} weight="regular" />

                      <span>{menu.title}</span>

                      <CaretDownIcon
                        size={15}
                        className={`mobile-chevron ${
                          expanded ? "rotated" : ""
                        }`}
                      />
                    </button>

                    <div
                      id={panelId}
                      hidden={!expanded}
                      className="mobile-menu-content"
                    >
                      {menu.items?.map(renderLink)}

                      {menu.groups?.map((group, groupIndex) => {
                        const subExpanded =
                          openSubmenu === group.title;

                        const subPanelId =
                          `mobile-sub-panel-${index}-${groupIndex}`;

                        return (
                          <div
                            key={group.title}
                            className="mobile-service-group"
                          >
                            <button
                              type="button"
                              className={`mobile-service-toggle ${
                                subExpanded ? "active" : ""
                              }`}
                              onClick={() =>
                                toggleSubmenu(group.title)
                              }
                              aria-expanded={subExpanded}
                              aria-controls={subPanelId}
                            >
                              <span>{group.title}</span>

                              <CaretDownIcon
                                size={13}
                                className={`mobile-chevron ${
                                  subExpanded ? "rotated" : ""
                                }`}
                              />
                            </button>

                            <div
                              id={subPanelId}
                              hidden={!subExpanded}
                              className="mobile-service-links"
                            >
                              {group.items.map(renderLink)}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}

              {/* Contact Us */}
              <Link
                to="/contact-us"
                onClick={handleClose}
                className={`mobile-menu-item ${
                  isActive("/contact-us") ? "active" : ""
                }`}
              >
                <PhoneIcon size={22} />
                <span>Contact Us</span>
              </Link>
            </nav>

            {/* Bottom section */}
            <div className="mobile-menu-footer">

              <Link
                to="/donate"
                onClick={handleClose}
                className="mobile-donate-button"
              >
                <HeartIcon size={21} weight="fill" />
                Donate Now
              </Link>

              <div className="mobile-social-label">
                Connect with us
              </div>

              <div className="mobile-social-links">
                <a
                  href="https://www.facebook.com/profile.php?id=61552785959134"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mobile-social facebook"
                  aria-label="Facebook"
                >
                  <FacebookLogoIcon size={25} weight="fill" />
                </a>

                <a
                  href="https://www.instagram.com/savvysilverstars/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mobile-social instagram"
                  aria-label="Instagram"
                >
                  <InstagramLogoIcon size={25} weight="fill" />
                </a>
              </div>

            </div>
          </Offcanvas.Body>
        </Navbar.Offcanvas>
      </Container>
    </Navbar>
  );
}

export default NavBarMobile;