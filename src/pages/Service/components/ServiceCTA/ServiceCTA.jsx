import Reveal from "../../../../components/ui/Reveal/Reveal";
import styles from "./ServiceCTA.module.css";

const whatsappLink =
  "https://wa.me/2349031745824?text=Hello%20Alpha%20Empire%2C%20I%27d%20like%20to%20make%20an%20enquiry.";

function ServiceCTA() {
  return (
    <section className={styles.cta}>
      <Reveal>
        <div className={styles.content}>
          <h2>Prefer WhatsApp?</h2>

          <p>
            You can also reach us directly on WhatsApp if you'd rather have
            a quick conversation.
          </p>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.button}
          >
            Chat with us
          </a>
        </div>
      </Reveal>
    </section>
  );
}

export default ServiceCTA;