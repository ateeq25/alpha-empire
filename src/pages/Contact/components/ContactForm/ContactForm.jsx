
import { useState } from "react";
import styles from "./ContactForm.module.css";

function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  async function handleSubmit(event) {
    event.preventDefault();

    setIsSubmitting(true);
    setStatus({ type: "", message: "" });

    const form = event.currentTarget;
    const formData = new FormData(form);

    const firstName = formData.get("firstName");
    const lastName = formData.get("lastName");
    const email = formData.get("email");
    const phone = formData.get("phone");
    const message = formData.get("message");

    const enquiryData = {
      access_key: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY,
      subject: "New Contact Enquiry | Alpha Empire",
      from_name: `${firstName} ${lastName}`,
      email,
      phone,
      message: message || "No additional information provided.",
    };

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(enquiryData),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        form.reset();

        setStatus({
          type: "success",
          message: "Your message has been sent successfully. We'll be in touch.",
        });
      } else {
        throw new Error(result.message || "Something went wrong.");
      }
    } catch (error) {
      setStatus({
        type: "error",
        message: "We couldn't send your message. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className={styles.contactFormSection}>
      <div className={styles.container}>
        <div className={styles.intro}>
          <h2>Let's talk</h2>
          <p>
            Have a question, an idea, or something you'd like to discuss?
            Send us a message and we'll get back to you.
          </p>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.formGrid}>
            <div className={styles.field}>
              <label htmlFor="firstName">First name</label>
              <input
                type="text"
                id="firstName"
                name="firstName"
                placeholder="Enter your first name"
                autoComplete="given-name"
                required
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="lastName">Last name</label>
              <input
                type="text"
                id="lastName"
                name="lastName"
                placeholder="Enter your last name"
                autoComplete="family-name"
                required
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="email">Email address</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email address"
                autoComplete="email"
                required
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="phone">Phone number</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                placeholder="Enter your phone number"
                autoComplete="tel"
                required
              />
            </div>

            <div className={`${styles.field} ${styles.fullWidth}`}>
              <label htmlFor="message">Additional information</label>
              <textarea
                id="message"
                name="message"
                rows="6"
                placeholder="Tell us a little about what you have in mind..."
              />
            </div>
          </div>

          {status.message && (
            <p
              className={`${styles.statusMessage} ${
                status.type === "success" ? styles.success : styles.error
              }`}
              role="status"
              aria-live="polite"
            >
              {status.message}
            </p>
          )}

          <button
            type="submit"
            className={styles.submitButton}
            disabled={isSubmitting}
          >
            {isSubmitting ? "Sending..." : "Send message"}
          </button>
        </form>
      </div>
    </section>
  );
}

export default ContactForm;
