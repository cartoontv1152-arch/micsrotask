import { Navigate } from 'react-router-dom'
import { useUser } from '../context/UserContext'

export default function PublicRoute({ children }) {
  const { userType, userData } = useUser()

  // If user is already logged in, redirect to their dashboard
  if (userType && userData) {
    if (userType === 'hunter') {
      return <Navigate to="/hunter/dashboard" replace />
    } else {
      return <Navigate to="/creator/dashboard" replace />
    }
  }

  return children
}


