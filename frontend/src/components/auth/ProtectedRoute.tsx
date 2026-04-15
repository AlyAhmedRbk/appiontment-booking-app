import { useContext, ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { AuthContext } from '../../context/AuthContext'
import { toast } from 'sonner'

interface ProtectedRouteProps {
  children: ReactNode
  roleRequired?: 'user' | 'admin'
}

export default function ProtectedRoute({ children, roleRequired }: ProtectedRouteProps) {
  const { user, isLoading } = useContext(AuthContext)
  const location = useLocation()

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (!user) {
    // Redirect to login if not authenticated
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  if (roleRequired && user.role !== roleRequired) {
    // Unauthorized access based on role
    toast.error(`Access Denied: ${roleRequired} role required.`)
    return <Navigate to="/dashboard" replace />
  }

  return <>{children}</>
}
