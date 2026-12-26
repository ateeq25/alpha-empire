import { useState } from "react";
import faqs from "../../../data/faqs";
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
        <h2>Frequently asked questions</h2>

        <div className={styles.faqList}>
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const answerId = `faq-answer-${index}`;

            return (
              <div className={styles.faqItem} key={faq.question}>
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
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FAQ;