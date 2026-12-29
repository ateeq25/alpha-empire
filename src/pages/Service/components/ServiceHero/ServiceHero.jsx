
import Reveal from "../../../../components/ui/Reveal/Reveal";
import styles from "./ServiceHero.module.css";

const serviceImages = import.meta.glob(
  "../../../../assets/optimized-images/*/*.webp",
  {
    eager: true,
    query: "?url",
    import: "default",
  }
);

function ServiceHero({ service }) {
  // Find all generated versions of this service's first image.
  const imageVariants = Object.entries(serviceImages)
    .filter(([path]) =>
      path.includes(
        `/optimized-images/${service.slug}/${service.slug}-01-`
      )
    )
    .sort((a, b) => {
      const widthA = Number(
        a[0].match(/-(\d+)\.webp$/)?.[1] || 0
      );

      const widthB = Number(
        b[0].match(/-(\d+)\.webp$/)?.[1] || 0
      );

      return widthB - widthA;
    });

  // Use the largest available image.
  const heroImage = imageVariants[0]?.[1];

  return (
    <section
      className={styles.hero}
      data-page-hero
      style={{
        "--hero-image": heroImage
          ? `url("${heroImage}")`
          : "none",
      }}
    >
      <div className={styles.overlay} />

      <div className={styles.content}>
        <Reveal>
          <h1>{service.name.toUpperCase()}</h1>
        </Reveal>

        <Reveal delay={150}>
          <p>{service.description}</p>
        </Reveal>
      </div>
    </section>
  );
}

export default ServiceHero;