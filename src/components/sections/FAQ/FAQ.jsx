
import { useState } from "react";
import faqs from "../../../data/faqs";
import Reveal from "../../ui/Reveal/Reveal";
import styles from "./FAQ.module.css";

function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  function toggleFAQ(index) {
    setOpenIndex((currentIndex) =>
      currentIndex === index ? null : index
    );
  }

  return (
    <section className={styles.faq}>
      <div className={styles.faqInner}>
        <Reveal>
          <h2>Frequently asked questions</h2>
        </Reveal>

        <div className={styles.faqList}>
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const answerId = `faq-answer-${index}`;

            return (
              <Reveal delay={index * 100} key={faq.question}>
                <div className={styles.faqItem}>
                  <button
                    type="button"
                    className={styles.faqQuestion}
                    onClick={() => toggleFAQ(index)}
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                  >
                    <span>{faq.question}</span>

                    <span
                      className={`${styles.faqIcon} ${
                        isOpen ? styles.openIcon : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <div
                    id={answerId}
                    className={`${styles.answerWrapper} ${
                      isOpen ? styles.answerOpen : ""
                    }`}
                    aria-hidden={!isOpen}
                  >
                    <div className={styles.answerInner}>
                      <p>{faq.answer}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FAQ;
