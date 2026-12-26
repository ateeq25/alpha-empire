import { Link } from 'react-router-dom'
import styles from './NotFound.module.css'

function NotFound() {
  return (
    <main className={styles.notFound}>
      <h1>404</h1>
      <h2>Page not found</h2>
      <p>Sorry, the page you're looking for doesn't exist.</p>

      <Link to="/" className={styles.homeLink}>
        Return to homepage
      </Link>
    </main>
  )
}

export default NotFound