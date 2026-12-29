import ServiceNavigation from "../ServiceNavigation/ServiceNavigation";
import styles from "./ServiceLayout.module.css";

function ServiceLayout({ children }) {
  return (
    <div className={styles.layout}>
      <aside className={styles.sidebar}>
        <ServiceNavigation />
      </aside>

      <div className={styles.content}>
        {children}
      </div>
    </div>
  );
}

export default ServiceLayout;