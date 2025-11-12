import React, { useState, useEffect } from 'react'
import { User, Mail, Trash2, Calendar, Shield } from 'lucide-react'
import toast from 'react-hot-toast'

const Students = () => {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [deleteModal, setDeleteModal] = useState(false)
  const [selectedStudent, setSelectedStudent] = useState(null)

  useEffect(() => {
    fetchStudents()
  }, [])

  const fetchStudents = async () => {
    try {
      const response = await fetch('http://localhost:3000/users/role/student')
      if (response.ok) {
        const data = await response.json()
        setStudents(data)
      }
    } catch (error) {
      console.error('Error fetching students:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteClick = (student) => {
    setSelectedStudent(student)
    setDeleteModal(true)
  }

  const handleDelete = async () => {
    try {
      const response = await fetch(`http://localhost:3000/users/${selectedStudent.uid}`, {
        method: 'DELETE'
      })

      if (response.ok) {
        setStudents(students.filter(s => s.uid !== selectedStudent.uid))
        setDeleteModal(false)
        setSelectedStudent(null)
        toast.success('Student deleted successfully')
      } else {
        toast.error('Failed to delete student')
      }
    } catch (error) {
      console.error('Error deleting student:', error)
      toast.error('Error deleting student')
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
    <div className="max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-4xl font-bold text-[#00246B] mb-2">Students Management</h1>
        <p className="text-gray-600">Manage all students in the system</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow-md border-2 border-[#CADCFC] p-6">
          <div className="flex items-center gap-3">
            <User className="w-10 h-10 text-[#00246B]" />
            <div>
              <p className="text-3xl font-bold text-[#00246B]">{students.length}</p>
              <p className="text-sm text-gray-600">Total Students</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md border-2 border-[#CADCFC] p-6">
          <div className="flex items-center gap-3">
            <Shield className="w-10 h-10 text-green-600" />
            <div>
              <p className="text-3xl font-bold text-green-600">
                {students.filter(s => s.provider === 'google').length}
              </p>
              <p className="text-sm text-gray-600">Google Sign-in</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md border-2 border-[#CADCFC] p-6">
          <div className="flex items-center gap-3">
            <Mail className="w-10 h-10 text-blue-600" />
            <div>
              <p className="text-3xl font-bold text-blue-600">
                {students.filter(s => s.provider === 'email').length}
              </p>
              <p className="text-sm text-gray-600">Email Sign-in</p>
            </div>
          </div>
        </div>
      </div>

      {/* Students Table */}
      {students.length === 0 ? (
        <div className="card bg-white shadow-lg border-2 border-[#CADCFC]">
          <div className="card-body items-center text-center py-16">
            <User className="w-16 h-16 text-gray-400 mb-4" />
            <h3 className="text-xl font-semibold text-gray-600">No students found</h3>
            <p className="text-gray-500">Students will appear here once they register</p>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-lg border-2 border-[#CADCFC] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="table w-full">
              <thead className="bg-[#00246B] text-white">
                <tr>
                  <th className="text-white">Photo</th>
                  <th className="text-white">Name</th>
                  <th className="text-white">Email</th>
                  <th className="text-white">Provider</th>
                  <th className="text-white">Joined</th>
                  <th className="text-white">Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student) => (
                  <tr key={student.uid} className="hover:bg-gray-50">
                    <td>
                      <div className="avatar">
                        <div className="w-12 h-12 rounded-full ring ring-[#CADCFC]">
                          <img
                            src={student.photoURL || 'https://via.placeholder.com/150'}
                            alt={student.name}
                          />
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="font-semibold text-[#00246B]">{student.name}</div>
                    </td>
                    <td>
                      <div className="flex items-center gap-2">
                        <Mail className="w-4 h-4 text-gray-500" />
                        <span className="text-gray-700">{student.email}</span>
                      </div>
                    </td>
                    <td>
                      <div className={`badge ${
                        student.provider === 'google' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-blue-100 text-blue-800'
                      } border-none capitalize`}>
                        {student.provider}
                      </div>
                    </td>
                    <td>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Calendar className="w-4 h-4" />
                        {new Date(student.createdAt).toLocaleDateString()}
                      </div>
                    </td>
                    <td>
                      <button
                        onClick={() => handleDeleteClick(student)}
                        className="btn btn-sm btn-error text-white"
                      >
                        <Trash2 className="w-4 h-4" />
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteModal && selectedStudent && (
        <div className="modal modal-open">
          <div className="modal-box bg-white">
            <h3 className="font-bold text-2xl text-[#00246B] mb-4">Confirm Delete</h3>
            
            <div className="bg-red-50 p-4 rounded-lg border border-red-200 mb-4">
              <p className="text-red-800">
                Are you sure you want to delete this student? This action cannot be undone.
              </p>
            </div>

            <div className="bg-[#CADCFC]/20 p-4 rounded-lg mb-4">
              <p className="text-sm"><strong>Name:</strong> {selectedStudent.name}</p>
              <p className="text-sm"><strong>Email:</strong> {selectedStudent.email}</p>
            </div>

            <div className="modal-action">
              <button
                onClick={() => {
                  setDeleteModal(false)
                  setSelectedStudent(null)
                }}
                className="btn btn-outline"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="btn btn-error text-white"
              >
                Delete Student
              </button>
            </div>
          </div>
          <div className="modal-backdrop" onClick={() => {
            setDeleteModal(false)
            setSelectedStudent(null)
          }}></div>
        </div>
      )}
    </div>
  )
}

export default Students
