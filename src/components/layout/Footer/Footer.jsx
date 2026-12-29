import { Link } from "react-router-dom";
import styles from "./Footer.module.css";
import logo from "../../../assets/icons/alpha-empire-logo.svg";

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        {/* Logo */}
        <div className={styles.logoColumn}>
          <Link to="/" aria-label="Alpha Empire homepage">
            <img src={logo} alt="Alpha Empire" />
          </Link>
        </div>

        {/* Explore */}
        <div className={styles.footerColumn}>
          <h3>Explore</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/portfolio">Portfolio</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* Services */}
        <div className={styles.footerColumn}>
          <h3>Our services</h3>
          <ul>
            <li><Link to="/services/weddings">Weddings</Link></li>
            <li><Link to="/services/family-portraits">Family portraits</Link></li>
            <li><Link to="/services/portraits">Portraits</Link></li>
            <li><Link to="/services/graduations">Graduations</Link></li>
            <li><Link to="/services/fashion">Fashion</Link></li>
            <li><Link to="/services/events">Events</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div className={styles.footerColumn}>
          <h3>Get in touch</h3>
          <ul>
            <li>
              <a href="mailto:alphaempire7898@gmail.com">
                alphaempire7898@gmail.com
              </a>
            </li>
            <li>
              <a href="tel:+2349031745824">
                09031745824
              </a>
            </li>
          </ul>
        </div>

        {/* Socials */}
        <div className={styles.footerColumn}>
          <h3>Follow us</h3>
          <ul>
            <li>
              <a
                href="https://www.instagram.com/_alphaempire/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
              </a>
            </li>
            <li>
              <a
                href="https://www.tiktok.com/@moh_lsk0"
                target="_blank"
                rel="noopener noreferrer"
              >
                TikTok
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className={styles.footerBottom}>
        <p>© 2027 Alpha Empire. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;