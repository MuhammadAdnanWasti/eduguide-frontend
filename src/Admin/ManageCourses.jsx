import React, { useState, useEffect } from 'react'
import { Plus, BookOpen, Edit2, Trash2, Star } from 'lucide-react'
import toast from 'react-hot-toast'

const ManageCourses = () => {
  const [courses, setCourses] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [editMode, setEditMode] = useState(false)
  const [currentCourse, setCurrentCourse] = useState(null)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    image: '',
    category: '',
    duration: '',
    instructor: '',
    level: '',
    objectives: '',
    featured: false
  })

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
    }
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const courseData = {
      ...formData,
      objectives: formData.objectives.split('\n').filter(obj => obj.trim()),
      featured: formData.featured || false,
      createdAt: editMode ? currentCourse.createdAt : new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }

    try {
      const url = editMode 
        ? `http://localhost:3000/courses/${currentCourse._id}`
        : 'http://localhost:3000/courses'
      
      const response = await fetch(url, {
        method: editMode ? 'PATCH' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(courseData)
      })

      if (response.ok) {
        fetchCourses()
        resetForm()
        toast.success(`Course ${editMode ? 'updated' : 'created'} successfully!`)
      } else {
        toast.error('Failed to save course')
      }
    } catch (error) {
      console.error('Error saving course:', error)
      toast.error('Error saving course')
    }
  }

  const handleEdit = (course) => {
    setCurrentCourse(course)
    setFormData({
      title: course.title,
      description: course.description,
      image: course.image || '',
      category: course.category || '',
      duration: course.duration || '',
      instructor: course.instructor || '',
      level: course.level || '',
      objectives: (course.objectives || []).join('\n'),
      featured: course.featured || false
    })
    setEditMode(true)
    setShowModal(true)
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this course?')) return

    try {
      const response = await fetch(`http://localhost:3000/courses/${id}`, {
        method: 'DELETE'
      })

      if (response.ok) {
        setCourses(courses.filter(c => c._id !== id))
        toast.success('Course deleted successfully!')
      } else {
        toast.error('Failed to delete course')
      }
    } catch (error) {
      console.error('Error deleting course:', error)
      toast.error('Error deleting course')
    }
  }

  const toggleFeatured = async (id, featured) => {
    try {
      const response = await fetch(`http://localhost:3000/courses/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ featured })
      })

      if (response.ok) {
        setCourses(courses.map(c => c._id === id ? { ...c, featured } : c))
        toast.success(featured ? 'Course featured!' : 'Course unfeatured!')
      } else {
        toast.error('Failed to update course')
      }
    } catch (error) {
      console.error('Error updating course:', error)
      toast.error('Error updating course')
    }
  }

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      image: '',
      category: '',
      duration: '',
      instructor: '',
      level: '',
      objectives: ''
    })
    setEditMode(false)
    setCurrentCourse(null)
    setShowModal(false)
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-4xl font-bold text-[#00246B] mb-2">Manage Courses</h1>
          <p className="text-gray-600">Create, edit, and manage courses</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="btn bg-[#00246B] text-white"
        >
          <Plus className="w-5 h-5" />
          Add Course
        </button>
      </div>

      {courses.length === 0 ? (
        <div className="card bg-white shadow-lg border-2 border-[#CADCFC]">
          <div className="card-body items-center text-center py-16">
            <BookOpen className="w-16 h-16 text-gray-400 mb-4" />
            <h3 className="text-xl font-semibold text-gray-600">No courses yet</h3>
            <p className="text-gray-500">Create your first course to get started</p>
          </div>
        </div>
      ) : (
        <div className="grid gap-6">
          {courses.map((course) => (
            <div key={course._id} className="card bg-white shadow-lg border-2 border-[#CADCFC]">
              <div className="card-body">
                <div className="flex gap-6">
                  <img
                    src={course.image || 'https://via.placeholder.com/200x150?text=Course'}
                    alt={course.title}
                    className="w-48 h-32 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h2 className="card-title text-2xl text-[#00246B] mb-2">
                      {course.title}
                      {course.featured && (
                        <Star className="w-5 h-5 text-yellow-500 fill-yellow-500 inline ml-2" />
                      )}
                    </h2>
                    <div className="badge bg-[#CADCFC] text-[#00246B] border-none mb-2">
                      {course.category || 'General'}
                    </div>
                    <p className="text-gray-600 line-clamp-2">{course.description}</p>
                    <div className="flex gap-4 mt-3 text-sm text-gray-500">
                      <span>Duration: {course.duration || 'N/A'}</span>
                      <span>Instructor: {course.instructor || 'N/A'}</span>
                      <span>Level: {course.level || 'N/A'}</span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <button
                      onClick={() => toggleFeatured(course._id, !course.featured)}
                      className={`btn btn-sm ${course.featured ? 'bg-yellow-500 hover:bg-yellow-600' : 'bg-blue-500 hover:bg-blue-600' } text-white`}
                    >
                      <Star className={`w-4 h-4 ${course.featured ? 'fill-white' : ''}`} />
                      {course.featured ? 'Featured' : 'Feature'}
                    </button>
                    <button
                      onClick={() => handleEdit(course)}
                      className="btn btn-sm bg-[#00246B] text-white"
                    >
                      <Edit2 className="w-4 h-4" />
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(course._id)}
                      className="btn btn-sm btn-error text-white"
                    >
                      <Trash2 className="w-4 h-4" />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add/Edit Course Modal */}
      {showModal && (
        <div className="modal modal-open">
          <div className="modal-box max-w-3xl bg-white">
            <h3 className="font-bold text-2xl text-[#00246B] mb-4">
              {editMode ? 'Edit Course' : 'Add New Course'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">Title</span>
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  className="input input-bordered"
                  required
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">Description</span>
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  className="textarea textarea-bordered h-24"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Category</span>
                  </label>
                  <input
                    type="text"
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="input input-bordered"
                    placeholder="e.g., AI, Science"
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Duration</span>
                  </label>
                  <input
                    type="text"
                    name="duration"
                    value={formData.duration}
                    onChange={handleInputChange}
                    className="input input-bordered"
                    placeholder="e.g., 4 weeks"
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Instructor</span>
                  </label>
                  <input
                    type="text"
                    name="instructor"
                    value={formData.instructor}
                    onChange={handleInputChange}
                    className="input input-bordered"
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Level</span>
                  </label>
                  <input
                    type="text"
                    name="level"
                    value={formData.level}
                    onChange={handleInputChange}
                    className="input input-bordered"
                    placeholder="e.g., Beginner, Advanced"
                  />
                </div>
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">Image URL</span>
                </label>
                <input
                  type="url"
                  name="image"
                  value={formData.image}
                  onChange={handleInputChange}
                  className="input input-bordered"
                  placeholder="https://example.com/image.jpg"
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">Learning Objectives (one per line)</span>
                </label>
                <textarea
                  name="objectives"
                  value={formData.objectives}
                  onChange={handleInputChange}
                  className="textarea textarea-bordered h-24"
                  placeholder="Objective 1&#10;Objective 2&#10;Objective 3"
                />
              </div>

              <div className="modal-action">
                <button type="button" onClick={resetForm} className="btn btn-outline">
                  Cancel
                </button>
                <button type="submit" className="btn bg-[#00246B] text-white">
                  {editMode ? 'Update' : 'Create'} Course
                </button>
              </div>
            </form>
          </div>
          <div className="modal-backdrop" onClick={resetForm}></div>
        </div>
      )}
    </div>
  )
}

export default ManageCourses
