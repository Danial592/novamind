import { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import { company } from "../data/content";
import "./navbar.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const links = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About" },
    { to: "/coworking-space", label: "Coworking" },
    { to: "/courses", label: "Courses" },
    { to: "/contact", label: "Contact" },
  ];

  const closeMenus = () => {
    setOpen(false);
    setFaqOpen(false);
    setServicesOpen(false);
  };

  return (
    <header className={`nav ${scrolled ? "nav--scrolled" : ""}`}>
      <div className="container nav__inner">

        {/* Logo */}
        <Link
  to="/"
  className="nav__logo"
  onClick={closeMenus}
>
  <img
    src="/novamind-logo.png.png"
    alt="NovaMind (SMC • PVT) Limited"
    className="nav__logo-image"
  />
</Link>

        {/* Navigation Links */}
        <nav className={`nav__links ${open ? "is-open" : ""}`}>

          {links.slice(0, 2).map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                isActive ? "is-active" : ""
              }
              onClick={closeMenus}
            >
              {link.label}
            </NavLink>
          ))}

          {/* Services Dropdown */}
          <div className="nav__dropdown">

            <button
              type="button"
              className="nav__dropdown-button"
              onClick={() => {
                setServicesOpen(!servicesOpen);
                setFaqOpen(false);
              }}
              aria-expanded={servicesOpen}
              aria-haspopup="menu"
            >
              Services

              <ChevronDown
                size={16}
                className={servicesOpen ? "rotate-icon" : ""}
              />
            </button>

            {servicesOpen && (
              <div className="nav__dropdown-menu">

                <NavLink
                  to="/services"
                  onClick={closeMenus}
                >
                  All Services
                </NavLink>

                <NavLink
                  to="/website-development"
                  onClick={closeMenus}
                >
                  Website Development
                </NavLink>

                <NavLink
                  to="/digital-marketing-services"
                  onClick={closeMenus}
                >
                  Digital Marketing Services
                </NavLink>

                <NavLink
                  to="/camera-surveillance-services"
                  onClick={closeMenus}
                >
                  Camera Surveillance Services
                </NavLink>

                <NavLink
                  to="/accounting-bookkeeping-services"
                  onClick={closeMenus}
                >
                  Accounting & Bookkeeping
                </NavLink>

              </div>
            )}

          </div>

          {/* Remaining Navigation Links */}
          {links.slice(2).map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                isActive ? "is-active" : ""
              }
              onClick={closeMenus}
            >
              {link.label}
            </NavLink>
          ))}

          {/* FAQs Dropdown */}
          <div className="nav__dropdown">

            <button
              type="button"
              className="nav__dropdown-button"
              onClick={() => {
                setFaqOpen(!faqOpen);
                setServicesOpen(false);
              }}
              aria-expanded={faqOpen}
              aria-haspopup="menu"
            >
              FAQs

              <ChevronDown
                size={16}
                className={faqOpen ? "rotate-icon" : ""}
              />
            </button>

            {faqOpen && (
              <div className="nav__dropdown-menu">

                <NavLink
                  to="/faq"
                  onClick={closeMenus}
                >
                  All FAQs
                </NavLink>

                <NavLink
                  to="/our-team"
                  onClick={closeMenus}
                >
                  Our Team
                </NavLink>

              </div>
            )}

          </div>

          {/* Get a Quote Button */}
          {/* Get in Touch Button */}
<a
  href={`mailto:${company.email}`}
  className="btn btn--primary nav__cta"
  onClick={closeMenus}
>
  Get in Touch
</a>

        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="nav__toggle"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close Menu" : "Open Menu"}
          aria-expanded={open}
        >
          {open ? (
            <X size={24} />
          ) : (
            <Menu size={24} />
          )}
        </button>

      </div>
    </header>
  );
}