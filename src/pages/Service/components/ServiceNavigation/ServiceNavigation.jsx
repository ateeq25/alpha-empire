import { useEffect, useState } from "react";
import styles from "./ServiceNavigation.module.css";

const sections = [
  { label: "Selected works", id: "selected-works" },
  { label: "Pricing & packages", id: "pricing-packages" },
  { label: "How it works", id: "how-it-works" },
  { label: "Make enquiry", id: "make-enquiry" },
];

function ServiceNavigation() {
  const [activeSection, setActiveSection] = useState("selected-works");

  useEffect(() => {
    const sectionElements = sections
      .map((section) => document.getElementById(section.id))
      .filter(Boolean);

    if (!sectionElements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visibleSections.length > 0) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -65% 0px",
      },
    );

    sectionElements.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const [isOpen, setIsOpen] = useState(false);

  return (
  <nav className={styles.navigation} aria-label="On this page">
    <button
      type="button"
      className={styles.toggle}
      onClick={() => setIsOpen((prev) => !prev)}
      aria-expanded={isOpen}
      aria-label="Toggle page navigation"
    >
      <span>On this page</span>
      <span
        className={`${styles.toggleIcon} ${isOpen ? styles.rotated : ""}`}
        aria-hidden="true"
      />
    </button>

    <ul className={`${styles.list} ${isOpen ? styles.open : ""}`}>
      {sections.map((section) => (
        <li key={section.id}>
          <a
            href={`#${section.id}`}
            className={activeSection === section.id ? styles.active : ""}
            aria-current={
              activeSection === section.id ? "location" : undefined
            }
            onClick={() => setIsOpen(false)}
          >
            {section.label}
          </a>
        </li>
      ))}
    </ul>
  </nav>
);
}

export default ServiceNavigation;
