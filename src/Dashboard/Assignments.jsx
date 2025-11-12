import React, { useState, use, useEffect } from 'react'
import { AuthContext } from '../context/AuthContext'
import useRole from '../hooks/useRole'
import { Plus, FileText, Calendar, Clock, Send } from 'lucide-react'
import toast from 'react-hot-toast'

const Assignments = () => {
  const { user } = use(AuthContext)
  const { role, loading } = useRole()
  const [assignments, setAssignments] = useState([])
  const [submissions, setSubmissions] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [showSubmitModal, setShowSubmitModal] = useState(false)
  const [selectedAssignment, setSelectedAssignment] = useState(null)
  const [submissionText, setSubmissionText] = useState('')
  const [newAssignment, setNewAssignment] = useState({
    title: '',
    description: '',
    dueDate: '',
    subject: ''
  })

  // Fetch assignments and submissions on component mount
  useEffect(() => {
    fetchAssignments()
    if (role === 'student') {
      fetchSubmissions()
    }
  }, [role])

  const fetchAssignments = async () => {
    try {
      const response = await fetch('http://localhost:3000/assignments')
      if (response.ok) {
        const data = await response.json()
        setAssignments(data)
      }
    } catch (error) {
      console.error('Error fetching assignments:', error)
    }
  }

  const fetchSubmissions = async () => {
    try {
      const response = await fetch(`http://localhost:3000/submissions/student/${user.uid}`)
      if (response.ok) {
        const data = await response.json()
        setSubmissions(data)
      }
    } catch (error) {
      console.error('Error fetching submissions:', error)
    }
  }

  const isAssignmentSubmitted = (assignmentId) => {
    return submissions.some(sub => sub.assignmentId === assignmentId)
  }

  const handleOpenSubmitModal = (assignment) => {
    setSelectedAssignment(assignment)
    setShowSubmitModal(true)
  }

  const handleSubmitAssignment = async (e) => {
    e.preventDefault()

    const submission = {
      assignmentId: selectedAssignment._id,
      assignmentTitle: selectedAssignment.title,
      studentId: user.uid,
      studentName: user.displayName,
      studentEmail: user.email,
      submissionText: submissionText,
      submittedAt: new Date().toISOString(),
      status: 'pending'
    }

    try {
      const response = await fetch('http://localhost:3000/submissions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(submission)
      })

      if (response.ok) {
        const data = await response.json()
        setSubmissions([...submissions, data])
        setSubmissionText('')
        setShowSubmitModal(false)
        setSelectedAssignment(null)
        toast.success('Assignment submitted successfully!')
      } else {
        toast.error('Failed to submit assignment')
      }
    } catch (error) {
      console.error('Error submitting assignment:', error)
      toast.error('Error submitting assignment')
    }
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setNewAssignment(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    const assignment = {
      ...newAssignment,
      teacherId: user.uid,
      teacherName: user.displayName,
      createdAt: new Date().toISOString()
    }

    try {
      const response = await fetch('http://localhost:3000/assignments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(assignment)
      })

      if (response.ok) {
        const data = await response.json()
        setAssignments([data, ...assignments])
        setNewAssignment({ title: '', description: '', dueDate: '', subject: '' })
        setShowModal(false)
        toast.success('Assignment created successfully!')
      } else {
        toast.error('Failed to create assignment')
      }
    } catch (error) {
      console.error('Error creating assignment:', error)
      toast.error('Error creating assignment')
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
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-4xl font-bold text-[#00246B] mb-2">Assignments</h1>
          <p className="text-gray-600">
            {role === 'teacher' ? 'Create and manage assignments' : 'View your assignments'}
          </p>
        </div>

        {role === 'teacher' && (
          <button 
            onClick={() => setShowModal(true)}
            className="btn bg-[#00246B] text-white hover:bg-[#00246B]/90"
          >
            <Plus className="w-5 h-5" />
            Create Assignment
          </button>
        )}
      </div>

      {/* Assignments List */}
      {assignments.length === 0 ? (
        <div className="card bg-white shadow-lg border-2 border-[#CADCFC]">
          <div className="card-body items-center text-center py-16">
            <FileText className="w-16 h-16 text-gray-400 mb-4" />
            <h3 className="text-xl font-semibold text-gray-600">No assignments yet</h3>
            <p className="text-gray-500">
              {role === 'teacher' 
                ? 'Create your first assignment to get started' 
                : 'No assignments have been posted yet'}
            </p>
          </div>
        </div>
      ) : (
        <div className="grid gap-4">
          {assignments.map((assignment) => (
            <div key={assignment._id} className="card bg-white shadow-lg border-2 border-[#CADCFC] hover:shadow-xl transition-shadow">
              <div className="card-body">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h2 className="card-title text-2xl text-[#00246B] mb-2">
                      {assignment.title}
                    </h2>
                    <div className="badge bg-[#CADCFC] text-[#00246B] border-none mb-3">
                      {assignment.subject}
                    </div>
                    <p className="text-gray-600 mb-4">{assignment.description}</p>
                    
                    <div className="flex gap-4 text-sm text-gray-500">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>Due: {new Date(assignment.dueDate).toLocaleDateString()}</span>
                      </div>
                      {role === 'teacher' && (
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          <span>Posted: {new Date(assignment.createdAt).toLocaleDateString()}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {role === 'student' && (
                    <button 
                      className="btn btn-sm bg-[#00246B] text-white"
                      onClick={() => handleOpenSubmitModal(assignment)}
                      disabled={isAssignmentSubmitted(assignment._id)}
                    >
                      {isAssignmentSubmitted(assignment._id) ? 'Submitted' : 'Submit'}
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create Assignment Modal */}
      {showModal && (
        <div className="modal modal-open">
          <div className="modal-box max-w-2xl bg-white">
            <h3 className="font-bold text-2xl text-[#00246B] mb-4">Create New Assignment</h3>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">Title</span>
                </label>
                <input
                  type="text"
                  name="title"
                  value={newAssignment.title}
                  onChange={handleInputChange}
                  className="input input-bordered"
                  placeholder="Assignment title"
                  required
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">Subject</span>
                </label>
                <input
                  type="text"
                  name="subject"
                  value={newAssignment.subject}
                  onChange={handleInputChange}
                  className="input input-bordered"
                  placeholder="e.g., Mathematics, Science"
                  required
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">Description</span>
                </label>
                <textarea
                  name="description"
                  value={newAssignment.description}
                  onChange={handleInputChange}
                  className="textarea textarea-bordered h-32"
                  placeholder="Assignment details and instructions"
                  required
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">Due Date</span>
                </label>
                <input
                  type="date"
                  name="dueDate"
                  value={newAssignment.dueDate}
                  onChange={handleInputChange}
                  className="input input-bordered"
                  required
                />
              </div>

              <div className="modal-action">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="btn btn-outline"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn bg-[#00246B] text-white"
                >
                  Create Assignment
                </button>
              </div>
            </form>
          </div>
          <div className="modal-backdrop" onClick={() => setShowModal(false)}></div>
        </div>
      )}

      {/* Submit Assignment Modal */}
      {showSubmitModal && selectedAssignment && (
        <div className="modal modal-open">
          <div className="modal-box max-w-2xl bg-white">
            <h3 className="font-bold text-2xl text-[#00246B] mb-4">
              Submit Assignment: {selectedAssignment.title}
            </h3>
            
            <div className="bg-[#CADCFC]/20 p-4 rounded-lg mb-4">
              <p className="text-sm text-gray-600"><strong>Subject:</strong> {selectedAssignment.subject}</p>
              <p className="text-sm text-gray-600"><strong>Due Date:</strong> {new Date(selectedAssignment.dueDate).toLocaleDateString()}</p>
            </div>

            <form onSubmit={handleSubmitAssignment} className="space-y-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">Your Answer</span>
                </label>
                <textarea
                  value={submissionText}
                  onChange={(e) => setSubmissionText(e.target.value)}
                  className="textarea textarea-bordered h-64"
                  placeholder="Write your assignment answer here..."
                  required
                />
                <label className="label">
                  <span className="label-text-alt text-orange-600">
                    ⚠️ You can only submit once. Please review your answer before submitting.
                  </span>
                </label>
              </div>

              <div className="modal-action">
                <button
                  type="button"
                  onClick={() => {
                    setShowSubmitModal(false)
                    setSelectedAssignment(null)
                    setSubmissionText('')
                  }}
                  className="btn btn-outline"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn bg-[#00246B] text-white"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Submit Assignment
                </button>
              </div>
            </form>
          </div>
          <div className="modal-backdrop" onClick={() => {
            setShowSubmitModal(false)
            setSelectedAssignment(null)
            setSubmissionText('')
          }}></div>
        </div>
      )}
    </div>
  )
}

export default Assignments
