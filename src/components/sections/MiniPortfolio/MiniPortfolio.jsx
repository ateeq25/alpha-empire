
import { Link } from "react-router-dom";
import Image from "../../ui/Image/Image";
import styles from "./MiniPortfolio.module.css";

const imageFiles = Object.entries(
  import.meta.glob("../../../assets/optimized-images/portfolio/*.webp", {
    eager: true,
    query: "?url",
    import: "default",
  }),
).map(([path, src]) => {
  const match = path.match(/portfolio-(\d+)-(\d+)\.webp$/);

  return {
    number: Number(match[1]),
    width: Number(match[2]),
    src,
  };
});

const images = Array.from({ length: 6 }, (_, index) => {
  const number = index + 1;

  const variants = imageFiles
    .filter((image) => image.number === number)
    .sort((a, b) => a.width - b.width);

  const preferred =
    variants.find((image) => image.width === 800) ||
    variants[variants.length - 1];

  return {
    src: preferred?.src,
    srcSet: variants
      .map((image) => `${image.src} ${image.width}w`)
      .join(", "),
    sizes: "(max-width: 809px) 100vw, (max-width: 1199px) 33vw, 30vw",
  };
});

const columns = [
  {
    name: "Left",
    images: [images[0], images[1]],
  },
  {
    name: "Middle",
    images: [images[2], images[3]],
  },
  {
    name: "Right",
    images: [images[4], images[5]],
  },
];

function MiniPortfolio() {
  return (
    <section className={styles.portfolio}>
      <div className={styles.portfolioInner}>
        <div className={styles.imageGrid}>
          {columns.map((column, columnIndex) => (
            <div
              className={`${styles.column} ${styles[`column${columnIndex + 1}`]}`}
              key={column.name}
            >
              {column.images.map((image, imageIndex) => (
                <div className={styles.imageTile} key={imageIndex}>
                  {image.src && (
                    <Image
                      src={image.src}
                      srcSet={image.srcSet}
                      sizes={image.sizes}
                      alt="Selected photograph from the Alpha Empire portfolio"
                      position="center top"
                    />
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className={styles.portfolioCta}>
          <Link to="/portfolio" className={styles.portfolioLink}>
            Explore our portfolio <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default MiniPortfolio;
