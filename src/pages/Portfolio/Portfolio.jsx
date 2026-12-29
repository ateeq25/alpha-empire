
import styles from "./Portfolio.module.css";
import PortfolioHero from "./components/PortfolioHero/PortfolioHero";
import PortfolioGallery from "./components/PortfolioGallery/PortfolioGallery";

function Portfolio() {
  return (
    <main className={styles.portfolioPage}>
      <PortfolioHero />
      <PortfolioGallery />
    </main>
  );
}

export default Portfolio;
