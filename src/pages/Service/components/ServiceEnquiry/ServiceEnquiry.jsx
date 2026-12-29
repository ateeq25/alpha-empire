import { useState } from "react";
import Reveal from "../../../../components/ui/Reveal/Reveal";
import styles from "./ServiceEnquiry.module.css";

function ServiceEnquiry({ service, selectedPackage, onSelectPackage }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setIsSubmitting(true);
    setSubmitStatus("");

    const enquiryData = {
      access_key: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY,
      subject: `New ${service.name} Enquiry`,
      from_name: formData.name,
      email: formData.email,
      phone: formData.phone,
      service: service.name,
      package: selectedPackage,
      preferred_date: formData.date || "Not specified",
      message: formData.message || "No additional message",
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

      if (result.success) {
        setSubmitStatus("success");

        setFormData({
          name: "",
          email: "",
          phone: "",
          date: "",
          message: "",
        });

        onSelectPackage("");
      } else {
        throw new Error(result.message || "Something went wrong.");
      }
    } catch (error) {
      console.error("Form submission error:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section id="make-enquiry" className={styles.enquiry}>
      <Reveal>
        <div className={styles.heading}>
          <p className={styles.eyebrow}>LET'S TALK</p>
          <h2>Make an enquiry</h2>
          <p className={styles.description}>
            Tell us a little about what you have in mind. We'll be happy to
            discuss the details with you.
          </p>
        </div>
      </Reveal>

      <Reveal delay={100}>
        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.field}>
            <label htmlFor="name">Your name</label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="email">Email address</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="phone">Phone number</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              placeholder="Enter your phone number"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="package">Select a package</label>
            <select
              id="package"
              name="package"
              value={selectedPackage}
              onChange={(event) => onSelectPackage(event.target.value)}
              required
            >
              <option value="" disabled>
                Choose a package
              </option>

              {service.packages.map((pkg) => (
                <option key={pkg.name} value={pkg.name}>
                  {pkg.name}
                </option>
              ))}
            </select>
          </div>

          <div className={styles.field}>
            <label htmlFor="date">Preferred date</label>
            <input
              id="date"
              name="date"
              type="date"
              value={formData.date}
              onChange={handleChange}
            />
          </div>

          <div className={`${styles.field} ${styles.fullWidth}`}>
            <label htmlFor="message">Tell us more about your plans</label>
            <textarea
              id="message"
              name="message"
              placeholder="Share any details that might help us understand what you need..."
              rows={5}
              value={formData.message}
              onChange={handleChange}
            />
          </div>

          <div className={styles.formFooter}>
            <p>
              By submitting this form, you agree to be contacted regarding your
              enquiry.
            </p>

            <button
              type="submit"
              className={styles.submit}
              disabled={isSubmitting}
            >
              {isSubmitting ? "Sending..." : "Send enquiry"}
            </button>
          </div>
        </form>

        {submitStatus === "success" && (
          <p role="status" className={styles.successMessage}>
            Your enquiry has been sent successfully. We'll be in touch soon.
          </p>
        )}

        {submitStatus === "error" && (
          <p role="alert" className={styles.errorMessage}>
            We couldn't send your enquiry. Please try again.
          </p>
        )}
      </Reveal>
    </section>
  );
}

export default ServiceEnquiry;
