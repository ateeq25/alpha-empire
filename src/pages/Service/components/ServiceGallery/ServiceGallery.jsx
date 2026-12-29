import { useMemo } from "react";
import Reveal from "../../../../components/ui/Reveal/Reveal";
import styles from "./ServiceGallery.module.css";

const serviceImages = import.meta.glob(
  "../../../../assets/optimized-images/*/*.webp",
  {
    eager: true,
    query: "?url",
    import: "default",
  },
);

function ServiceGallery({ service }) {
  const galleryImages = useMemo(() => {
    const images = Object.entries(serviceImages).filter(([path]) => {
      return path.includes(`/optimized-images/${service.slug}/`);
    });

    // Group different optimized sizes of the same image.
    const groupedImages = {};

    images.forEach(([path, src]) => {
      const filename = path.split("/").pop();

      const match = filename.match(/^(.+)-(\d+)-(\d+)\.webp$/);

      if (!match) return;

      const [, imageName, imageNumber, width] = match;

      const imageKey = `${imageName}-${imageNumber}`;

      if (!groupedImages[imageKey]) {
        groupedImages[imageKey] = {
          number: Number(imageNumber),
          width: Number(width),
          src,
        };
      } else if (Number(width) > groupedImages[imageKey].width) {
        groupedImages[imageKey] = {
          number: Number(imageNumber),
          width: Number(width),
          src,
        };
      }
    });

    return Object.values(groupedImages)
      .sort((a, b) => a.number - b.number)
      .slice(0, 6);
  }, [service.slug]);

  return (
    <section id="selected-works" className={styles.gallery}>
      <Reveal>
        <div className={styles.heading}>
          <h2>Selected works</h2>
        </div>
      </Reveal>

      <div className={styles.grid}>
        {galleryImages.map((image, index) => (
          <Reveal key={image.number} delay={(index % 3) * 100}>
            <div className={styles.imageWrapper}>
              <img
                src={image.src}
                alt={`${service.name} photography`}
                loading="lazy"
              />
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default ServiceGallery;
