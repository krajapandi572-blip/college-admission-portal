import { useState } from 'react'
import { useNavigate, useLocation, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function StudentLogin() {
  const { loginStudent } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const redirectTo = location.state?.from?.pathname || '/student/status'

  function handleSubmit(e) {
    e.preventDefault()
    const result = loginStudent(username, password)
    if (!result.ok) {
      setError(result.error)
      return
    }
    navigate(redirectTo, { replace: true })
  }

  return (
    <main className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <span className="eyebrow">Student Access</span>
        <h2>Log in to your application</h2>
        <p className="auth-sub">
          Use the username and password issued to you by the admissions office.
        </p>

        <label>
          Username
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="e.g. arjun.mehta"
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
          <summary>Need a sample login?</summary>
          <p>Try <span className="mono">arjun.mehta</span> / <span className="mono">pass1001</span></p>
        </details>

        <Link to="/" className="back-link">← Back to home</Link>
      </form>
    </main>
  )
}
