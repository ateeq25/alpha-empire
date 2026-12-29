import styles from "./Contact.module.css";
import ContactHero from "./components/ContactHero/ContactHero";
import ContactForm from "./components/ContactForm/ContactForm";

function Contact() {
  return (
    <main className={styles.contactPage}>
      <ContactHero />

      <ContactForm />
    </main>
  );
}

export default Contact;