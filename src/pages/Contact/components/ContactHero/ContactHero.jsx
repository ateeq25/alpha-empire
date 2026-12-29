
import styles from "./ContactHero.module.css";

const portfolioImages = import.meta.glob(
  "../../../../assets/optimized-images/portfolio/portfolio-02-*.webp",
  {
    eager: true,
    query: "?url",
    import: "default",
  }
);

const heroImage = Object.entries(portfolioImages)
  .sort((a, b) => {
    const widthA = Number(a[0].match(/-(\d+)\.webp$/)?.[1] || 0);
    const widthB = Number(b[0].match(/-(\d+)\.webp$/)?.[1] || 0);

    return widthB - widthA;
  })[0]?.[1];

function ContactHero() {
  return (
    <section
      className={styles.hero}
      data-page-hero
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      <div className={styles.overlay} />
      <h1 className={styles.title}>CONTACT US</h1>
    </section>
  );
}

export default ContactHero;
