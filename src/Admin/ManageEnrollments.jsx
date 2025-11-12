import React, { useState, useEffect } from 'react'
import { Users, CheckCircle, XCircle, Clock } from 'lucide-react'
import toast from 'react-hot-toast'

const ManageEnrollments = () => {
  const [enrollments, setEnrollments] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchEnrollments()
  }, [])

  const fetchEnrollments = async () => {
    try {
      const response = await fetch('http://localhost:3000/enrollments')
      if (response.ok) {
        const data = await response.json()
        setEnrollments(data)
      }
    } catch (error) {
      console.error('Error fetching enrollments:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleStatusChange = async (id, status) => {
    try {
      const response = await fetch(`http://localhost:3000/enrollments/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      })

      if (response.ok) {
        setEnrollments(enrollments.map(e => 
          e._id === id ? { ...e, status } : e
        ))
        toast.success(`Enrollment ${status}!`)
      } else {
        toast.error('Failed to update enrollment')
      }
    } catch (error) {
      console.error('Error updating enrollment:', error)
      toast.error('Error updating enrollment')
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <span className="loading loading-spinner loading-lg text-[#00246B]"></span>
      </div>
    )
  }

  const pendingEnrollments = enrollments.filter(e => e.status === 'pending')
  const approvedEnrollments = enrollments.filter(e => e.status === 'approved')

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-4xl font-bold text-[#00246B] mb-2">Manage Enrollments</h1>
        <p className="text-gray-600">Approve or reject student enrollment requests</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow-md border-2 border-[#CADCFC] p-6">
          <div className="flex items-center gap-3">
            <Users className="w-10 h-10 text-[#00246B]" />
            <div>
              <p className="text-3xl font-bold text-[#00246B]">{enrollments.length}</p>
              <p className="text-sm text-gray-600">Total Enrollments</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md border-2 border-[#CADCFC] p-6">
          <div className="flex items-center gap-3">
            <Clock className="w-10 h-10 text-orange-600" />
            <div>
              <p className="text-3xl font-bold text-orange-600">{pendingEnrollments.length}</p>
              <p className="text-sm text-gray-600">Pending</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md border-2 border-[#CADCFC] p-6">
          <div className="flex items-center gap-3">
            <CheckCircle className="w-10 h-10 text-green-600" />
            <div>
              <p className="text-3xl font-bold text-green-600">{approvedEnrollments.length}</p>
              <p className="text-sm text-gray-600">Approved</p>
            </div>
          </div>
        </div>
      </div>

      {/* Pending Enrollments */}
      {pendingEnrollments.length > 0 && (
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-[#00246B] mb-4">Pending Requests</h2>
          <div className="bg-white rounded-lg shadow-lg border-2 border-[#CADCFC] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="table w-full">
                <thead className="bg-[#00246B] text-white">
                  <tr>
                    <th className="text-white">Student</th>
                    <th className="text-white">Course</th>
                    <th className="text-white">Enrolled Date</th>
                    <th className="text-white">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {pendingEnrollments.map((enrollment) => (
                    <tr key={enrollment._id} className="hover:bg-gray-50">
                      <td>
                        <div>
                          <div className="font-semibold text-[#00246B]">{enrollment.studentName}</div>
                          <div className="text-sm text-gray-500">{enrollment.studentEmail}</div>
                        </div>
                      </td>
                      <td>
                        <div className="font-medium text-gray-700">{enrollment.courseTitle}</div>
                      </td>
                      <td>
                        <div className="text-sm text-gray-600">
                          {new Date(enrollment.enrolledAt).toLocaleDateString()}
                        </div>
                      </td>
                      <td>
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleStatusChange(enrollment._id, 'approved')}
                            className="btn btn-sm bg-green-600 text-white hover:bg-green-700"
                          >
                            <CheckCircle className="w-4 h-4" />
                            Approve
                          </button>
                          <button
                            onClick={() => handleStatusChange(enrollment._id, 'rejected')}
                            className="btn btn-sm btn-error text-white"
                          >
                            <XCircle className="w-4 h-4" />
                            Reject
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Approved Enrollments */}
      <div>
        <h2 className="text-2xl font-bold text-[#00246B] mb-4">Approved Enrollments</h2>
        {approvedEnrollments.length === 0 ? (
          <div className="card bg-white shadow-lg border-2 border-[#CADCFC]">
            <div className="card-body items-center text-center py-16">
              <Users className="w-16 h-16 text-gray-400 mb-4" />
              <h3 className="text-xl font-semibold text-gray-600">No approved enrollments yet</h3>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-lg border-2 border-[#CADCFC] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="table w-full">
                <thead className="bg-[#00246B] text-white">
                  <tr>
                    <th className="text-white">Student</th>
                    <th className="text-white">Course</th>
                    <th className="text-white">Enrolled Date</th>
                    <th className="text-white">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {approvedEnrollments.map((enrollment) => (
                    <tr key={enrollment._id} className="hover:bg-gray-50">
                      <td>
                        <div>
                          <div className="font-semibold text-[#00246B]">{enrollment.studentName}</div>
                          <div className="text-sm text-gray-500">{enrollment.studentEmail}</div>
                        </div>
                      </td>
                      <td>
                        <div className="font-medium text-gray-700">{enrollment.courseTitle}</div>
                      </td>
                      <td>
                        <div className="text-sm text-gray-600">
                          {new Date(enrollment.enrolledAt).toLocaleDateString()}
                        </div>
                      </td>
                      <td>
                        <div className="badge bg-green-100 text-green-800 border-none">
                          <CheckCircle className="w-4 h-4 mr-1" />
                          Approved
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default ManageEnrollments
