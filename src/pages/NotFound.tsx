import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="py-24 text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-accent">|ψ|² ≈ 0 here</p>
      <h1 className="mt-3 text-3xl font-bold text-white">Page not found</h1>
      <Link to="/" className="mt-6 inline-block text-accent hover:text-white">
        ← Back home
      </Link>
    </div>
  )
}
