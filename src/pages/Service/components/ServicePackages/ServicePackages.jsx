import Reveal from "../../../../components/ui/Reveal/Reveal";
import styles from "./ServicePackages.module.css";

function formatPrice(price) {
  return `₦${price.toLocaleString("en-NG")}`;
}

function getPriceLabel(pkg) {
  if (pkg.pricingType === "hourly") {
    return `${formatPrice(pkg.price)} / hour`;
  }

  if (pkg.pricingType === "per-outfit") {
    return `${formatPrice(pkg.price)} / outfit`;
  }

  return formatPrice(pkg.price);
}

function ServicePackages({ service, onSelectPackage }) {
  return (
    <section id="pricing-packages" className={styles.packages}>
      <Reveal>
        <div className={styles.heading}>
          <p className={styles.eyebrow}>INVESTMENT</p>
          <h2>Pricing & packages</h2>
          <p className={styles.description}>
            Choose a package that works best for your needs.
          </p>
        </div>
      </Reveal>

      <div className={styles.grid}>
        {service.packages.map((pkg, index) => (
          <Reveal key={pkg.name} delay={index * 100}>
            <article className={styles.card}>
              <div className={styles.cardContent}>
                <h3>{pkg.name}</h3>

                <p className={styles.price}>{getPriceLabel(pkg)}</p>

                {pkg.minimumHours && (
                  <p className={styles.minimum}>
                    Minimum booking: {pkg.minimumHours} hours
                  </p>
                )}

                <div className={styles.divider} />

                <ul className={styles.features}>
                  {pkg.features.map((feature) => (
                    <li key={feature}>
                      <span aria-hidden="true">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#make-enquiry"
                className={styles.button}
                onClick={() => onSelectPackage(pkg.name)}
              >
                Make an enquiry
              </a>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default ServicePackages;
