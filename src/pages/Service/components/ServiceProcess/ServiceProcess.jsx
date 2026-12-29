
import Reveal from "../../../../components/ui/Reveal/Reveal";
import styles from "./ServiceProcess.module.css";

const steps = [
  {
    number: "01",
    title: "Make an enquiry",
    description:
      "Tell us about the service you're interested in and what you have in mind.",
  },
  {
    number: "02",
    title: "Discuss the details",
    description:
      "We'll discuss your requirements, preferences and the details of the session or event.",
  },
  {
    number: "03",
    title: "Confirm your booking",
    description:
      "Finalise the arrangements and secure your booking.",
  },
  {
    number: "04",
    title: "Receive your photographs",
    description:
      "Get your finished photographs after the session or event.",
  },
];

function ServiceProcess() {
  return (
    <section id="how-it-works" className={styles.process}>
      <Reveal>
        <div className={styles.heading}>
          <h2>How it works</h2>
          <p className={styles.description}>
            From your first enquiry to receiving your photographs,
            here's what to expect.
          </p>
        </div>
      </Reveal>

      <div className={styles.steps}>
        {steps.map((step, index) => (
          <Reveal key={step.number} delay={index * 100}>
            <article className={styles.step}>
              <span className={styles.number}>{step.number}</span>
              <div className={styles.stepContent}>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default ServiceProcess;
