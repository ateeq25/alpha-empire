
import { Link } from "react-router-dom";
import Image from "../../ui/Image/Image";
import Reveal from "../../ui/Reveal/Reveal";
import styles from "./Services.module.css";

const serviceDetails = [
  { name: "Weddings", slug: "weddings" },
  { name: "Portraits", slug: "portraits" },
  { name: "Graduations", slug: "graduations" },
  { name: "Fashion", slug: "fashion" },
  { name: "Events", slug: "events" },
  { name: "Family Portraits", slug: "family-portraits" },
];

// Load images from the corresponding service folders.

const serviceImageFiles = Object.entries(
  import.meta.glob(
    "../../../assets/optimized-images/{weddings,portraits,graduations,fashion,events,family-portraits}/*.webp",
    {
      eager: true,
      query: "?url",
      import: "default",
    },
  ),
).map(([path, src]) => {
  const match = path.match(/\/([^/]+)\/([^/]+)-(\d+)\.webp$/);

  return {
    category: match[1],
    width: Number(match[3]),
    src,
  };
});

const services = serviceDetails.map((service) => {
  const variants = serviceImageFiles
    .filter((image) => image.category === service.slug)
    .sort((a, b) => a.width - b.width);

  const preferred =
    variants.find((image) => image.width === 600) ||
    variants[variants.length - 1];

  return {
    ...service,
    image: preferred?.src,
    imageSrcSet: variants
      .map((image) => `${image.src} ${image.width}w`)
      .join(", "),
    imageSizes: "(max-width: 809px) 100vw, (max-width: 1199px) 50vw, 33vw",
  };
});

function Services() {
  return (
    <section className={styles.services}>
      <div className={styles.servicesInner}>
        <Reveal>
          <h2>Our Services</h2>
        </Reveal>

        <div className={styles.servicesGrid}>
          {services.map((service, index) => (
            <article className={styles.serviceItem} key={service.slug}>
              {service.image && (
                <Reveal delay={index * 100}>
                  <Link
                    to={`/services/${service.slug}`}
                    className={styles.serviceImage}
                    aria-label={`Explore ${service.name} photography`}
                  >
                    <Image
                      src={service.image}
                      srcSet={service.imageSrcSet}
                      sizes={service.imageSizes}
                      alt={`${service.name} photography`}
                      position="center"
                    />
                  </Link>
                </Reveal>
              )}

              <Reveal delay={index * 100 + 100}>
                <div>
                  <h3>{service.name}</h3>

                  <Link
                    to={`/services/${service.slug}`}
                    className={styles.serviceLink}
                  >
                    Explore service <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </Reveal>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;