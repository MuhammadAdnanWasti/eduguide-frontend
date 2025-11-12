import React, { useState, useEffect } from 'react'
import { User, Mail, Trash2, Calendar, Shield } from 'lucide-react'
import toast from 'react-hot-toast'

const Teachers = () => {
  const [teachers, setTeachers] = useState([])
  const [loading, setLoading] = useState(true)
  const [deleteModal, setDeleteModal] = useState(false)
  const [selectedTeacher, setSelectedTeacher] = useState(null)

  useEffect(() => {
    fetchTeachers()
  }, [])

  const fetchTeachers = async () => {
    try {
      const response = await fetch('http://localhost:3000/users/role/teacher')
      if (response.ok) {
        const data = await response.json()
        setTeachers(data)
      }
    } catch (error) {
      console.error('Error fetching teachers:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteClick = (teacher) => {
    setSelectedTeacher(teacher)
    setDeleteModal(true)
  }

  const handleDelete = async () => {
    try {
      const response = await fetch(`http://localhost:3000/users/${selectedTeacher.uid}`, {
        method: 'DELETE'
      })

      if (response.ok) {
        setTeachers(teachers.filter(t => t.uid !== selectedTeacher.uid))
        setDeleteModal(false)
        setSelectedTeacher(null)
        toast.success('Teacher deleted successfully')
      } else {
        toast.error('Failed to delete teacher')
      }
    } catch (error) {
      console.error('Error deleting teacher:', error)
      toast.error('Error deleting teacher')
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
        <h1 className="text-4xl font-bold text-[#00246B] mb-2">Teachers Management</h1>
        <p className="text-gray-600">Manage all teachers in the system</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow-md border-2 border-[#CADCFC] p-6">
          <div className="flex items-center gap-3">
            <User className="w-10 h-10 text-[#00246B]" />
            <div>
              <p className="text-3xl font-bold text-[#00246B]">{teachers.length}</p>
              <p className="text-sm text-gray-600">Total Teachers</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md border-2 border-[#CADCFC] p-6">
          <div className="flex items-center gap-3">
            <Shield className="w-10 h-10 text-green-600" />
            <div>
              <p className="text-3xl font-bold text-green-600">
                {teachers.filter(t => t.provider === 'google').length}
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
                {teachers.filter(t => t.provider === 'email').length}
              </p>
              <p className="text-sm text-gray-600">Email Sign-in</p>
            </div>
          </div>
        </div>
      </div>

      {/* Teachers Table */}
      {teachers.length === 0 ? (
        <div className="card bg-white shadow-lg border-2 border-[#CADCFC]">
          <div className="card-body items-center text-center py-16">
            <User className="w-16 h-16 text-gray-400 mb-4" />
            <h3 className="text-xl font-semibold text-gray-600">No teachers found</h3>
            <p className="text-gray-500">Teachers will appear here once they register</p>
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
                {teachers.map((teacher) => (
                  <tr key={teacher.uid} className="hover:bg-gray-50">
                    <td>
                      <div className="avatar">
                        <div className="w-12 h-12 rounded-full ring ring-[#CADCFC]">
                          <img
                            src={teacher.photoURL || 'https://via.placeholder.com/150'}
                            alt={teacher.name}
                          />
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="font-semibold text-[#00246B]">{teacher.name}</div>
                    </td>
                    <td>
                      <div className="flex items-center gap-2">
                        <Mail className="w-4 h-4 text-gray-500" />
                        <span className="text-gray-700">{teacher.email}</span>
                      </div>
                    </td>
                    <td>
                      <div className={`badge ${
                        teacher.provider === 'google' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-blue-100 text-blue-800'
                      } border-none capitalize`}>
                        {teacher.provider}
                      </div>
                    </td>
                    <td>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Calendar className="w-4 h-4" />
                        {new Date(teacher.createdAt).toLocaleDateString()}
                      </div>
                    </td>
                    <td>
                      <button
                        onClick={() => handleDeleteClick(teacher)}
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
      {deleteModal && selectedTeacher && (
        <div className="modal modal-open">
          <div className="modal-box bg-white">
            <h3 className="font-bold text-2xl text-[#00246B] mb-4">Confirm Delete</h3>
            
            <div className="bg-red-50 p-4 rounded-lg border border-red-200 mb-4">
              <p className="text-red-800">
                Are you sure you want to delete this teacher? This action cannot be undone.
              </p>
            </div>

            <div className="bg-[#CADCFC]/20 p-4 rounded-lg mb-4">
              <p className="text-sm"><strong>Name:</strong> {selectedTeacher.name}</p>
              <p className="text-sm"><strong>Email:</strong> {selectedTeacher.email}</p>
            </div>

            <div className="modal-action">
              <button
                onClick={() => {
                  setDeleteModal(false)
                  setSelectedTeacher(null)
                }}
                className="btn btn-outline"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="btn btn-error text-white"
              >
                Delete Teacher
              </button>
            </div>
          </div>
          <div className="modal-backdrop" onClick={() => {
            setDeleteModal(false)
            setSelectedTeacher(null)
          }}></div>
        </div>
      )}
    </div>
  )
}

export default Teachers
