import React, { use } from 'react'
import { Navigate } from 'react-router'
import { AuthContext } from '../context/AuthContext'
import useRole from '../hooks/useRole'

const StudentRoute = ({ children }) => {
  const { user, authLoading } = use(AuthContext)
  const { role, loading: roleLoading } = useRole()

  console.log('StudentRoute - User:', user)
  console.log('StudentRoute - Role:', role)
  console.log('StudentRoute - Auth Loading:', authLoading)
  console.log('StudentRoute - Role Loading:', roleLoading)

  if (authLoading || roleLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/auth/login" replace />
  }

  if (role !== 'student') {
    return <Navigate to="/" replace />
  }

  return children
}

export default StudentRoute
