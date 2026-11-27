import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function NotFound() {
  useEffect(() => {
    document.title = 'Page Not Found | Abraham Bassayi'
  }, [])

  return (
    <main className="not-found">
      <div>
        <p className="not-found__code" aria-hidden="true">404</p>
        <h1 className="not-found__title">Page Not Found</h1>
        <p className="not-found__text">
          The page you're looking for doesn't exist or may have been moved.
        </p>
        <Link to="/" className="btn btn--primary">
          <ArrowLeft size={16} /> Back to Homepage
        </Link>
      </div>
    </main>
  )
}
