
import Reveal from "../../ui/Reveal/Reveal";
import styles from "./Values.module.css";

function Values() {
  return (
    <section className={styles.values}>
      <div className={styles.overlay} />

      <div className={styles.valuesInner}>
        <div className={styles.intro}>
          <Reveal>
            <h2>More than just a photograph.</h2>
          </Reveal>

          <Reveal delay={100}>
            <p>
              Alpha Empire captures memories that bring out your personality
              and show you at your best, with images you'll be happy to look
              back on.
            </p>
          </Reveal>
        </div>

        <Reveal delay={150}>
          <p className={styles.description}>
            We take the time to understand what you want from each session,
            creating a relaxed experience where you can feel comfortable, be
            yourself and walk away with photographs that feel personal and
            worth keeping.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export default Values;
