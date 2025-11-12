import React, { useState, useEffect, use } from 'react'
import { useParams, useNavigate } from 'react-router'
import { AuthContext } from '../context/AuthContext'
import useRole from '../hooks/useRole'
import { BookOpen, Clock, Users, Award, CheckCircle } from 'lucide-react'
import toast from 'react-hot-toast'

const CourseDetails = () => {
  const { id } = useParams()
  const { user } = use(AuthContext)
  const { role } = useRole()
  const navigate = useNavigate()
  const [course, setCourse] = useState(null)
  const [loading, setLoading] = useState(true)
  const [enrolled, setEnrolled] = useState(false)
  const [enrollmentStatus, setEnrollmentStatus] = useState(null)

  useEffect(() => {
    if (user) {
      fetchCourse()
      checkEnrollment()
    }
  }, [id, user])

  const fetchCourse = async () => {
    try {
      const response = await fetch(`http://localhost:3000/courses/${id}`)
      if (response.ok) {
        const data = await response.json()
        setCourse(data)
      }
    } catch (error) {
      console.error('Error fetching course:', error)
    } finally {
      setLoading(false)
    }
  }

  const checkEnrollment = async () => {
    try {
      const response = await fetch(`http://localhost:3000/enrollments/student/${user.uid}`)
      if (response.ok) {
        const enrollments = await response.json()
        const existing = enrollments.find(e => e.courseId === id)
        if (existing) {
          setEnrolled(true)
          setEnrollmentStatus(existing.status)
        }
      }
    } catch (error) {
      console.error('Error checking enrollment:', error)
    }
  }

  const handleEnroll = async () => {
    if (role !== 'student') {
      toast.error('Only students can enroll in courses')
      return
    }

    const enrollment = {
      courseId: id,
      courseTitle: course.title,
      studentId: user.uid,
      studentName: user.displayName,
      studentEmail: user.email,
      status: 'pending',
      enrolledAt: new Date().toISOString()
    }

    try {
      const response = await fetch('http://localhost:3000/enrollments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(enrollment)
      })

      if (response.ok) {
        setEnrolled(true)
        setEnrollmentStatus('pending')
        toast.success('Enrollment request submitted!')
      } else {
        const data = await response.json()
        toast.error(data.message || 'Failed to enroll')
      }
    } catch (error) {
      console.error('Error enrolling:', error)
      toast.error('Error enrolling in course')
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <span className="loading loading-spinner loading-lg text-[#00246B]"></span>
      </div>
    )
  }

  if (!course) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-700">Course not found</h2>
          <button onClick={() => navigate('/courses')} className="btn bg-[#00246B] text-white mt-4">
            Back to Courses
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-xl shadow-lg border-2 border-[#CADCFC] overflow-hidden">
          <figure className="h-96">
            <img
              src={course.image || 'https://via.placeholder.com/800x400?text=Course'}
              alt={course.title}
              className="w-full h-full object-cover"
            />
          </figure>

          <div className="p-8">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h1 className="text-4xl font-bold text-[#00246B] mb-2">{course.title}</h1>
                <div className="badge bg-[#CADCFC] text-[#00246B] border-none">
                  {course.category || 'General'}
                </div>
              </div>

              {role === 'student' && (
                <div>
                  {!enrolled ? (
                    <button
                      onClick={handleEnroll}
                      className="btn bg-[#00246B] text-white btn-lg"
                    >
                      Enroll Now
                    </button>
                  ) : (
                    <div className={`badge badge-lg btn ${
                      enrollmentStatus === 'approved' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-orange-100 text-orange-800'
                    } border-none`}>
                      {enrollmentStatus === 'approved' ? (
                        <>
                          <CheckCircle className="w-4 h-4 mr-1" />
                          Enrolled
                        </>
                      ) : (
                        'Pending Approval'
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <div className="flex items-center gap-3 p-4 bg-[#CADCFC]/20 rounded-lg">
                <Clock className="w-6 h-6 text-[#00246B]" />
                <div>
                  <p className="text-sm text-gray-600">Duration</p>
                  <p className="font-semibold text-[#00246B]">{course.duration || '4 weeks'}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-[#CADCFC]/20 rounded-lg">
                <Users className="w-6 h-6 text-[#00246B]" />
                <div>
                  <p className="text-sm text-gray-600">Instructor</p>
                  <p className="font-semibold text-[#00246B]">{course.instructor || 'Expert Instructor'}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-[#CADCFC]/20 rounded-lg">
                <Award className="w-6 h-6 text-[#00246B]" />
                <div>
                  <p className="text-sm text-gray-600">Level</p>
                  <p className="font-semibold text-[#00246B]">{course.level || 'All Levels'}</p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-[#00246B] mb-3">Course Description</h2>
                <p className="text-gray-700 leading-relaxed">{course.description}</p>
              </div>

              {course.objectives && course.objectives.length > 0 && (
                <div>
                  <h2 className="text-2xl font-bold text-[#00246B] mb-3">What You'll Learn</h2>
                  <ul className="space-y-2">
                    {course.objectives.map((objective, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                        <span className="text-gray-700">{objective}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CourseDetails
