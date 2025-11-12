import React, { use, useState, useEffect } from 'react'
import { AuthContext } from '../context/AuthContext'
import useRole from '../hooks/useRole'
import { Mail, User, Calendar, Shield } from 'lucide-react'

const MyProfile = () => {
  const { user } = use(AuthContext)
  const { role, loading } = useRole()
  const [userData, setUserData] = useState(null)

  useEffect(() => {
    if (user?.email) {
      fetchUserData()
    }
  }, [user?.email])

  const fetchUserData = async () => {
    try {
      const response = await fetch(`http://localhost:3000/users/${user.email}`)
      if (response.ok) {
        const data = await response.json()
        setUserData(data)
      }
    } catch (error) {
      console.error('Error fetching user data:', error)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <span className="loading loading-spinner loading-lg text-[#00246B]"></span>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-4xl font-bold text-[#00246B] mb-2">My Profile</h1>
        <p className="text-gray-600">View your account information</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="md:col-span-1">
          <div className="card bg-white shadow-lg border-2 border-[#CADCFC]">
            <div className="card-body items-center text-center">
              <div className="avatar">
                <div className="w-32 rounded-full ring ring-[#00246B] ring-offset-base-100 ring-offset-2">
                  <img 
                    src={userData?.photoURL || user?.photoURL || 'https://via.placeholder.com/150'} 
                    alt="Profile" 
                  />
                </div>
              </div>

              <h2 className="card-title text-2xl text-[#00246B] mt-4">
                {userData?.name || user?.displayName || 'User'}
              </h2>
              
              <div className="badge badge-lg bg-[#CADCFC] text-[#00246B] border-none font-semibold mt-2">
                {role === 'student' ? 'Student' : 'Teacher'}
              </div>
            </div>
          </div>
        </div>

        {/* Information Card */}
        <div className="md:col-span-2">
          <div className="card bg-white shadow-lg border-2 border-[#CADCFC]">
            <div className="card-body">
              <h2 className="card-title text-2xl text-[#00246B] mb-4">
                Account Information
              </h2>

              <div className="space-y-4">
                {/* Email */}
                <div className="flex items-start gap-4 p-4 bg-[#CADCFC]/20 rounded-lg">
                  <Mail className="w-6 h-6 text-[#00246B] mt-1" />
                  <div className="flex-1">
                    <p className="text-sm text-gray-600 font-semibold">Email Address</p>
                    <p className="text-lg text-[#00246B]">{userData?.email || user?.email}</p>
                  </div>
                </div>

                {/* Name */}
                <div className="flex items-start gap-4 p-4 bg-[#CADCFC]/20 rounded-lg">
                  <User className="w-6 h-6 text-[#00246B] mt-1" />
                  <div className="flex-1">
                    <p className="text-sm text-gray-600 font-semibold">Full Name</p>
                    <p className="text-lg text-[#00246B]">{userData?.name || user?.displayName}</p>
                  </div>
                </div>

                {/* Role */}
                <div className="flex items-start gap-4 p-4 bg-[#CADCFC]/20 rounded-lg">
                  <Shield className="w-6 h-6 text-[#00246B] mt-1" />
                  <div className="flex-1">
                    <p className="text-sm text-gray-600 font-semibold">Account Type</p>
                    <p className="text-lg text-[#00246B] capitalize">{role}</p>
                  </div>
                </div>

                {/* Provider */}
                <div className="flex items-start gap-4 p-4 bg-[#CADCFC]/20 rounded-lg">
                  <Shield className="w-6 h-6 text-[#00246B] mt-1" />
                  <div className="flex-1">
                    <p className="text-sm text-gray-600 font-semibold">Sign In Method</p>
                    <p className="text-lg text-[#00246B] capitalize">{userData?.provider || 'Email'}</p>
                  </div>
                </div>

                {/* Created At */}
                <div className="flex items-start gap-4 p-4 bg-[#CADCFC]/20 rounded-lg">
                  <Calendar className="w-6 h-6 text-[#00246B] mt-1" />
                  <div className="flex-1">
                    <p className="text-sm text-gray-600 font-semibold">Member Since</p>
                    <p className="text-lg text-[#00246B]">
                      {userData?.createdAt 
                        ? new Date(userData.createdAt).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          })
                        : 'N/A'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MyProfile
