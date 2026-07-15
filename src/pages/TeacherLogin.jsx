import { useState } from 'react'
import { useNavigate, useLocation, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function TeacherLogin() {
  const { loginTeacher } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const redirectTo = location.state?.from?.pathname || '/teacher/dashboard'

  function handleSubmit(e) {
    e.preventDefault()
    const result = loginTeacher(username, password)
    if (!result.ok) {
      setError(result.error)
      return
    }
    navigate(redirectTo, { replace: true })
  }

  return (
    <main className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <span className="eyebrow">Admissions Office</span>
        <h2>Teacher / Officer log in</h2>
        <p className="auth-sub">Review, search, and update applicant records.</p>

        <label>
          Username
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="admin.rao"
            autoComplete="username"
            required
          />
        </label>

        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            autoComplete="current-password"
            required
          />
        </label>

        {error && <p className="form-error">{error}</p>}

        <button type="submit" className="btn-primary full">Log in</button>

        <details className="hint">
          <summary>Need the sample login?</summary>
          <p><span className="mono">admin.rao</span> / <span className="mono">teach@2026</span></p>
        </details>

        <Link to="/" className="back-link">← Back to home</Link>
      </form>
    </main>
  )
}
