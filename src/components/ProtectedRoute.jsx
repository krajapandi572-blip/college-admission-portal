import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

// Guards a route to a specific role. Uses the useLocation hook to remember
// where the user was headed so we can send them back after login.
export default function ProtectedRoute({ role, children }) {
  const { session } = useAuth()
  const location = useLocation()

  if (!session) {
    const redirectTo = role === 'teacher' ? '/teacher/login' : '/student/login'
    return <Navigate to={redirectTo} state={{ from: location }} replace />
  }

  if (session.role !== role) {
    return <Navigate to="/" replace />
  }

  return children
}
