import { Link } from "react-router-dom";
import styles from "./CallToAction.module.css";

function CallToAction() {
  return (
    <section className={styles.cta}>
      <div className={styles.overlay} />

      <div className={styles.ctaContent}>
        <h2>Let's create something worth keeping.</h2>

        <p>
          Whether you're planning a special occasion or simply want
          photographs of yourself, we'd love to hear from you. Get in
          touch with us to discuss your ideas and find the right
          photography package for you.
        </p>

        <Link to="/contact" className={styles.ctaButton}>
          Make an enquiry
        </Link>
      </div>
    </section>
  );
}

export default CallToAction;