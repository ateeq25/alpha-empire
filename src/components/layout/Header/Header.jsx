
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import styles from "./Header.module.css";
import logo from "../../../assets/icons/alpha-empire-logo.svg";

const services = [
  { name: "Weddings", path: "/services/weddings" },
  { name: "Portraits", path: "/services/portraits" },
  { name: "Graduations", path: "/services/graduations" },
  { name: "Fashion", path: "/services/fashion" },
  { name: "Events", path: "/services/events" },
  { name: "Family Portraits", path: "/services/family-portraits" },
];

function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isHeroVisible, setIsHeroVisible] = useState(true);

  useEffect(() => {
    function updateHeaderAppearance() {
      const currentScrollY = window.scrollY;
      const hero = document.querySelector("[data-page-hero]");
      const headerInner = document.querySelector("[data-header-inner]");

      const headerHeight = headerInner
        ? headerInner.getBoundingClientRect().height
        : 88;

      const heroVisible = hero
        ? hero.getBoundingClientRect().bottom > headerHeight
        : currentScrollY <= 10;

      setIsHeroVisible(heroVisible);
    }

    updateHeaderAppearance();

    window.addEventListener("scroll", updateHeaderAppearance, {
      passive: true,
    });

    window.addEventListener("resize", updateHeaderAppearance);

    return () => {
      window.removeEventListener("scroll", updateHeaderAppearance);
      window.removeEventListener("resize", updateHeaderAppearance);
    };
  }, []);

  function closeMenus() {
    setIsMobileMenuOpen(false);
  }

  return (
    <header
      className={`${styles.header} ${
        !isHeroVisible ? styles.headerRevealed : ""
      }`}
    >
      <div className={styles.headerInner} data-header-inner>
        {/* Logo */}
        <Link to="/" className={styles.logo} onClick={closeMenus}>
          <img src={logo} alt="Alpha Empire" />
        </Link>

        {/* Desktop Navigation */}
        <nav className={styles.desktopNavigation}>
          <Link to="/" onClick={closeMenus}>
            <span>Home</span>
          </Link>

          {/* Services Dropdown */}
          <div className={styles.servicesWrapper}>
            <button
              type="button"
              className={styles.servicesButton}
              aria-haspopup="true"
            >
              <span>Services</span>
              <span className={styles.chevron} aria-hidden="true" />
            </button>

            <div className={styles.dropdown}>
              {services.map((service) => (
                <Link
                  key={service.path}
                  to={service.path}
                  onClick={closeMenus}
                >
                  {service.name}
                </Link>
              ))}
            </div>
          </div>

          <Link to="/portfolio" onClick={closeMenus}>
            <span>Portfolio</span>
          </Link>

          <Link to="/contact" onClick={closeMenus}>
            <span>Contact</span>
          </Link>
        </nav>

        {/* Mobile Menu Trigger */}
        <div className={styles.mobileMenuTrigger}>
          {!isMobileMenuOpen && (
            <button
              type="button"
              className={styles.menuToggle}
              aria-label="Open menu"
              aria-expanded="false"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <span />
              <span />
            </button>
          )}
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      {isMobileMenuOpen && (
        <div className={styles.mobileDropdown}>
          <div className={styles.mobileDropdownHeader}>
            <Link to="/" className={styles.mobileLogo} onClick={closeMenus}>
              <img src={logo} alt="Alpha Empire" />
            </Link>

            <button
              type="button"
              className={styles.menuToggle}
              aria-label="Close menu"
              aria-expanded="true"
              onClick={closeMenus}
            >
              <span />
              <span />
            </button>
          </div>

          <nav className={styles.mobileNavigation}>
            <Link to="/" onClick={closeMenus}>
              Home
            </Link>

            <div className={styles.mobileServices}>
              <span>Services</span>

              {services.map((service) => (
                <Link
                  key={service.path}
                  to={service.path}
                  onClick={closeMenus}
                >
                  {service.name}
                </Link>
              ))}
            </div>

            <Link to="/portfolio" onClick={closeMenus}>
              Portfolio
            </Link>

            <Link to="/contact" onClick={closeMenus}>
              Contact
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

export default Header;