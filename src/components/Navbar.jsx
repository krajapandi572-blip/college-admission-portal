import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { session, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/')
  }

  return (
    <header className="navbar">
      <Link to="/" className="brand">
        <span className="brand-mark">M</span>
        <span className="brand-text">
          Meridian College of Technology
          <small>Admissions Portal</small>
        </span>
      </Link>

      <nav className="nav-links">
        {!session && (
          <>
            <Link to="/student/login">Student Login</Link>
            <Link to="/teacher/login">Teacher Login</Link>
          </>
        )}
        {session?.role === 'student' && (
          <>
            <Link to="/student/form">Application Form</Link>
            <Link to="/student/status">My Status</Link>
            <span className="who">{session.fullName}</span>
            <button className="btn-ghost" onClick={handleLogout}>Log out</button>
          </>
        )}
        {session?.role === 'teacher' && (
          <>
            <Link to="/teacher/dashboard">Dashboard</Link>
            <span className="who">{session.fullName}</span>
            <button className="btn-ghost" onClick={handleLogout}>Log out</button>
          </>
        )}
      </nav>
    </header>
  )
}
