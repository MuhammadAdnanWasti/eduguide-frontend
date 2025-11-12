import React, { useState, useEffect, use } from 'react'
import { AuthContext } from '../context/AuthContext'
import { BookOpen, Clock } from 'lucide-react'
import { Link } from 'react-router'

const PendingCourses = () => {
  const { user } = use(AuthContext)
  const [enrollments, setEnrollments] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user) {
      fetchEnrollments()
    }
  }, [user])

  const fetchEnrollments = async () => {
    try {
      const response = await fetch(`http://localhost:3000/enrollments/student/${user.uid}`)
      if (response.ok) {
        const data = await response.json()
        const pending = data.filter(e => e.status === 'pending')
        setEnrollments(pending)
      }
    } catch (error) {
      console.error('Error fetching enrollments:', error)
    } finally {
      setLoading(false)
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
    <div className="max-w-6xl mx-auto">
      <div className="mb-6">
        <h1 className="text-4xl font-bold text-[#00246B] mb-2">Pending Course Requests</h1>
        <p className="text-gray-600">Waiting for admin approval</p>
      </div>

      {enrollments.length === 0 ? (
        <div className="card bg-white shadow-lg border-2 border-[#CADCFC]">
          <div className="card-body items-center text-center py-16">
            <BookOpen className="w-16 h-16 text-gray-400 mb-4" />
            <h3 className="text-xl font-semibold text-gray-600">No pending requests</h3>
            <p className="text-gray-500">Enroll in a course to see pending requests here</p>
            <Link to="/courses" className="btn bg-[#00246B] text-white mt-4">
              Browse Courses
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid gap-6">
          {enrollments.map((enrollment) => (
            <div key={enrollment._id} className="card bg-white shadow-lg border-2 border-[#CADCFC]">
              <div className="card-body">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h2 className="card-title text-2xl text-[#00246B] mb-2">
                      {enrollment.courseTitle}
                    </h2>
                    <div className="badge bg-orange-100 text-orange-800 border-none mb-3">
                      <Clock className="w-4 h-4 mr-1" />
                      Pending Approval
                    </div>
                    <p className="text-sm text-gray-600">
                      Requested on: {new Date(enrollment.enrolledAt).toLocaleDateString()}
                    </p>
                    <p className="text-sm text-gray-500 mt-2">
                      Your enrollment request is being reviewed by the administrator
                    </p>
                  </div>
                  <Link
                    to={`/courses/${enrollment.courseId}`}
                    className="btn btn-outline"
                  >
                    View Course
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default PendingCourses
