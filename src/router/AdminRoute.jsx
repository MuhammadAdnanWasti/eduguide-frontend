import React, { use } from 'react'
import { Navigate, useLocation } from 'react-router'
import { AuthContext } from '../context/AuthContext'
import useRole from '../hooks/useRole'

const AdminRoute = ({ children }) => {
  const { user, loading: authLoading } = use(AuthContext)
  const { role, loading: roleLoading } = useRole()
  const location = useLocation()
console.log(role)
  if (authLoading || roleLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <span className="loading loading-spinner loading-lg text-[#00246B]"></span>
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/auth/login" state={location.pathname} replace />
  }

  // Check if user is admin
  // You can either check the role or have a specific admin field
  if (role !== 'admin') {
    //   console.log(role)
    return <Navigate to="/" replace />
  
  }

  return children
}

export default AdminRoute
