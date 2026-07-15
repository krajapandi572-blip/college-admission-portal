import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main className="page center-page">
      <span className="eyebrow">404</span>
      <h1>This page isn't on file</h1>
      <p>The route you followed doesn't match any record in the portal.</p>
      <Link to="/" className="btn-primary">Return home</Link>
    </main>
  )
}
