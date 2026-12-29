
import { useMemo } from "react";
import { Link } from "react-router-dom";
import Reveal from "../../../../components/ui/Reveal/Reveal";
import styles from "./ServicePortfolioCTA.module.css";

const serviceImages = import.meta.glob(
  "../../../../assets/optimized-images/*/*.webp",
  {
    eager: true,
    query: "?url",
    import: "default",
  },
);

function ServicePortfolioCTA({ service }) {
  const featuredImage = useMemo(() => {
    const images = Object.entries(serviceImages).filter(([path]) =>
      path.includes(`/optimized-images/${service.slug}/`),
    );

    const groupedImages = new Map();

    images.forEach(([path, src]) => {
      const filename = path.split("/").pop();
      const match = filename.match(/^(.+)-(\d+)-(\d+)\.webp$/);

      if (!match) return;

      const [, , imageNumber, width] = match;
      const imageId = Number(imageNumber);
      const numericWidth = Number(width);

      const existingImage = groupedImages.get(imageId);

      if (!existingImage || numericWidth > existingImage.width) {
        groupedImages.set(imageId, {
          number: imageId,
          width: numericWidth,
          src,
        });
      }
    });

    return Array.from(groupedImages.values()).sort(
      (a, b) => a.number - b.number,
    )[0] || null;
  }, [service.slug]);

  return (
    <section id="our-portfolio" className={styles.portfolioCTA}>
      <div className={styles.container}>
        <Reveal className={styles.imageReveal}>
          {featuredImage && (
            <div className={styles.imageWrapper}>
              <img
                src={featuredImage.src}
                alt={`${service.name} photography by Alpha Empire`}
                loading="lazy"
              />
            </div>
          )}
        </Reveal>

        <Reveal className={styles.content}>
          <span className={styles.eyebrow}>OUR PORTFOLIO</span>

          <h2>See our {service.name.toLowerCase()} photography</h2>

          <p>
            Every moment has its own story. Explore some of the
            {` ${service.name.toLowerCase()} `}
            we've had the opportunity to capture.
          </p>

          <Link
            to={`/portfolio?category=${service.slug}`}
            className={styles.portfolioLink}
          >
            Explore our work <span aria-hidden="true">→</span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

export default ServicePortfolioCTA;
