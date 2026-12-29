import styles from "./PortfolioHero.module.css";

function PortfolioHero() {
  return (
    <section className={styles.hero}>
      <div className={styles.content}>

        <h1>OUR WORK</h1>

        <p>
          A collection of people, places and moments we've had the privilege
          of capturing.
        </p>
      </div>
    </section>
  );
}

export default PortfolioHero;