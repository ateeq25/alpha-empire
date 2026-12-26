
import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <main>
      <h1>404</h1>
      <h2>Page not found</h2>
      <p>Sorry, the page you're looking for doesn't exist.</p>

      <Link to="/">
        Return to homepage
      </Link>
    </main>
  )
}

export default NotFound
