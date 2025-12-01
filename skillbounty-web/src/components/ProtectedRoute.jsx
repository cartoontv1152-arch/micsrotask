import { Navigate } from 'react-router-dom'
import { useUser } from '../context/UserContext'

export default function ProtectedRoute({ children, requiredType }) {
  const { userType, userData } = useUser()

  // If no user is logged in, redirect to landing
  if (!userType || !userData) {
    return <Navigate to="/" replace />
  }

  // If user type doesn't match required type, redirect to their dashboard
  if (requiredType && userType !== requiredType) {
    if (userType === 'hunter') {
      return <Navigate to="/hunter/dashboard" replace />
    } else {
      return <Navigate to="/creator/dashboard" replace />
    }
  }

  return children
}


