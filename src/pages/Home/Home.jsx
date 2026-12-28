import { useEffect, useState } from "react";
import styles from "./Home.module.css";
import Image from "../../components/ui/Image/Image";
import Services from "../../components/sections/Services/Services";
import Values from "../../components/sections/Values/Values";
import MiniPortfolio from "../../components/sections/MiniPortfolio/MiniPortfolio";
import CallToAction from "../../components/sections/CallToAction/CallToAction";
import FAQ from "../../components/sections/FAQ/FAQ";
import SEO from "../../components/ui/SEO/SEO";
import BusinessSchema from "../../components/ui/SEO/BusinessSchema";
import Reveal from "../../components/ui/Reveal/Reveal";

const homeImageFiles = Object.entries(
  import.meta.glob("../../assets/optimized-images/home/*.webp", {
    eager: true,
    query: "?url",
    import: "default",
  }),
).map(([path, src]) => {
  const match = path.match(/\/([^/]+)-(\d+)\.webp$/);

  return {
    name: match[1],
    width: Number(match[2]),
    src,
  };
});

const images = [...new Set(homeImageFiles.map((image) => image.name))]
  .sort()
  .map((name) => {
    const variants = homeImageFiles
      .filter((image) => image.name === name)
      .sort((a, b) => a.width - b.width);

    const preferred =
      variants.find((image) => image.width === 1280) ||
      variants[variants.length - 1];

    return {
      src: preferred.src,
      srcSet: variants
        .map((image) => `${image.src} ${image.width}w`)
        .join(", "),
      sizes: "100vw",
      position: "center",
      mobilePosition: "center",
    };
  });

const aboutImageFiles = Object.entries(
  import.meta.glob("../../assets/optimized-images/about/*.webp", {
    eager: true,
    query: "?url",
    import: "default",
  }),
).map(([path, src]) => {
  const match = path.match(/\/([^/]+)-(\d+)\.webp$/);

  return {
    name: match[1],
    width: Number(match[2]),
    src,
  };
});

const aboutImages = [...new Set(aboutImageFiles.map((image) => image.name))]
  .sort()
  .map((name) => {
    const variants = aboutImageFiles
      .filter((image) => image.name === name)
      .sort((a, b) => a.width - b.width);

    const preferred =
      variants.find((image) => image.width === 800) ||
      variants[variants.length - 1];

    return {
      src: preferred.src,
      srcSet: variants
        .map((image) => `${image.src} ${image.width}w`)
        .join(", "),
      sizes: "(max-width: 809px) 100vw, (max-width: 1199px) 50vw, 40vw",
    };
  });

function Home() {
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;

    const interval = setInterval(() => {
      setActiveImage((current) => (current + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <main className={styles.home}>
      <SEO />
      <BusinessSchema />

      {/* Hero Section */}
      <section className={styles.hero} data-page-hero>
        <div className={styles.heroBackground}>
          {images.map((image, index) => (
            <Image
              key={image.src}
              src={image.src}
              srcSet={image.srcSet}
              sizes={image.sizes}
              alt=""
              position={image.position}
              mobilePosition={image.mobilePosition}
              className={`${styles.heroImage} ${
                index === activeImage ? styles.activeImage : ""
              }`}
              loading={index === 0 ? "eager" : "lazy"}
            />
          ))}
        </div>

        <div className={styles.heroOverlay} />

        <div className={styles.heroContent}>
          <Reveal>
            <h1>
              Every photograph has a story and we make sure yours is worth
              telling.
            </h1>
          </Reveal>

          <Reveal delay={150}>
            <p>
              Years from now, you'll want to remember how it all looked, who was
              there, and how it felt to be part of it. We create photographs
              that bring those memories back.
            </p>
          </Reveal>
        </div>
      </section>

      {/* About Section */}
      {/* <section className={styles.about}>
        <div className={styles.aboutInner}>
          <div className={styles.aboutImages}>
            {aboutImages.length >= 2 && (
              <>
                <div className={styles.aboutImageLarge}>
                  <Image
                    src={aboutImages[0].src}
                    srcSet={aboutImages[0].srcSet}
                    sizes={aboutImages[0].sizes}
                    alt="Photography by Alpha Empire"
                    position="center"
                  />
                </div>

                <div className={styles.aboutImageSmall}>
                  <Image
                    src={aboutImages[1].src}
                    srcSet={aboutImages[1].srcSet}
                    sizes={aboutImages[1].sizes}
                    alt="A closer look at Alpha Empire photography"
                    position="center"
                  />
                </div>
              </>
            )}
          </div>

          <div className={styles.aboutContent}>
            <h2>There’s a story behind every frame.</h2>

            <p>
              Alpha Empire was born out of a love for visual storytelling and
              the desire to preserve life's most meaningful experiences. What
              started as an appreciation for the art of photography grew into a
              creative pursuit built around capturing people, places, and
              moments in their most genuine form.
            </p>

            <p>
              Today, that same passion guides everything we do. We believe good
              photography goes beyond taking a beautiful picture. It's about
              understanding the subject, noticing the details, and creating
              something that carries meaning beyond the moment it was captured.
              Every frame is an opportunity to tell a story, and we approach
              each one with creativity, intention, and a commitment to quality.
            </p>
          </div>
        </div>
      </section> */}

      <Services />

      <Values />

      <MiniPortfolio />

      <CallToAction />
      <FAQ />
    </main>
  );
}

export default Home;
