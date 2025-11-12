import React, { useState, useEffect } from 'react'
import { BookOpen, Clock, Users } from 'lucide-react'
import { Link } from 'react-router'

const Courses = () => {
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchCourses()
  }, [])

  const fetchCourses = async () => {
    try {
      const response = await fetch('http://localhost:3000/courses')
      if (response.ok) {
        const data = await response.json()
        setCourses(data)
      }
    } catch (error) {
      console.error('Error fetching courses:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <span className="loading loading-spinner loading-lg text-[#00246B]"></span>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-[#00246B] mb-4">Explore Our Courses</h1>
          <p className="text-xl text-gray-600">
            Enhance your skills with our comprehensive courses
          </p>
        </div>

        {courses.length === 0 ? (
          <div className="card bg-white shadow-lg border-2 border-[#CADCFC]">
            <div className="card-body items-center text-center py-16">
              <BookOpen className="w-16 h-16 text-gray-400 mb-4" />
              <h3 className="text-xl font-semibold text-gray-600">No courses available</h3>
              <p className="text-gray-500">Check back soon for new courses!</p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => (
              <Link
                key={course._id}
                to={`/courses/${course._id}`}
                className="card bg-white shadow-lg border-2 border-[#CADCFC] hover:shadow-xl transition-all hover:-translate-y-1"
              >
                <figure className="h-48">
                  <img
                    src={course.image || 'https://via.placeholder.com/400x300?text=Course'}
                    alt={course.title}
                    className="w-full h-full object-cover"
                  />
                </figure>
                <div className="card-body">
                  <h2 className="card-title text-[#00246B]">{course.title}</h2>
                  <p className="text-gray-600 line-clamp-2">{course.description}</p>
                  
                  <div className="flex items-center gap-4 mt-4 text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{course.duration || '4 weeks'}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      <span>{course.instructor || 'Expert'}</span>
                    </div>
                  </div>

                  <div className="card-actions justify-end mt-4">
                    <div className="badge bg-[#CADCFC] text-[#00246B] border-none">
                      {course.category || 'General'}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Courses
