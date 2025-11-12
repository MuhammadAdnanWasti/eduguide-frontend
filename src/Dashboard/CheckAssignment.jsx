import React, { useState, useEffect } from 'react'
import { FileText, User, Calendar, CheckCircle, XCircle } from 'lucide-react'
import toast from 'react-hot-toast'

const CheckAssignment = () => {
  const [submissions, setSubmissions] = useState([])
  const [selectedSubmission, setSelectedSubmission] = useState(null)
  const [showModal, setShowModal] = useState(false)
  const [marks, setMarks] = useState('')
  const [feedback, setFeedback] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchSubmissions()
  }, [])

  const fetchSubmissions = async () => {
    try {
      const response = await fetch('http://localhost:3000/submissions')
      if (response.ok) {
        const data = await response.json()
        setSubmissions(data)
      }
    } catch (error) {
      console.error('Error fetching submissions:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCheckSubmission = (submission) => {
    setSelectedSubmission(submission)
    setMarks(submission.marks || '')
    setFeedback(submission.feedback || '')
    setShowModal(true)
  }

  const handleGradeSubmission = async (e) => {
    e.preventDefault()

    const gradeData = {
      marks: Number(marks),
      feedback: feedback,
      status: 'graded',
      gradedAt: new Date().toISOString()
    }

    try {
      const response = await fetch(`http://localhost:3000/submissions/${selectedSubmission._id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(gradeData)
      })

      if (response.ok) {
        const updatedSubmission = await response.json()
        setSubmissions(submissions.map(sub => 
          sub._id === updatedSubmission._id ? updatedSubmission : sub
        ))
        setShowModal(false)
        setSelectedSubmission(null)
        setMarks('')
        setFeedback('')
        toast.success('Assignment graded successfully!')
      } else {
        toast.error('Failed to grade assignment')
      }
    } catch (error) {
      console.error('Error grading assignment:', error)
      toast.error('Error grading assignment')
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
        <h1 className="text-4xl font-bold text-[#00246B] mb-2">Check Assignments</h1>
        <p className="text-gray-600">Review and grade student submissions</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow-md border-2 border-[#CADCFC] p-4">
          <div className="flex items-center gap-3">
            <FileText className="w-8 h-8 text-[#00246B]" />
            <div>
              <p className="text-2xl font-bold text-[#00246B]">{submissions.length}</p>
              <p className="text-sm text-gray-600">Total Submissions</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md border-2 border-[#CADCFC] p-4">
          <div className="flex items-center gap-3">
            <CheckCircle className="w-8 h-8 text-green-600" />
            <div>
              <p className="text-2xl font-bold text-green-600">
                {submissions.filter(s => s.status === 'graded').length}
              </p>
              <p className="text-sm text-gray-600">Graded</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md border-2 border-[#CADCFC] p-4">
          <div className="flex items-center gap-3">
            <XCircle className="w-8 h-8 text-orange-600" />
            <div>
              <p className="text-2xl font-bold text-orange-600">
                {submissions.filter(s => s.status === 'pending').length}
              </p>
              <p className="text-sm text-gray-600">Pending</p>
            </div>
          </div>
        </div>
      </div>

      {/* Submissions List */}
      {submissions.length === 0 ? (
        <div className="card bg-white shadow-lg border-2 border-[#CADCFC]">
          <div className="card-body items-center text-center py-16">
            <FileText className="w-16 h-16 text-gray-400 mb-4" />
            <h3 className="text-xl font-semibold text-gray-600">No submissions yet</h3>
            <p className="text-gray-500">Student submissions will appear here</p>
          </div>
        </div>
      ) : (
        <div className="grid gap-4">
          {submissions.map((submission) => (
            <div
              key={submission._id}
              className="card bg-white shadow-lg border-2 border-[#CADCFC] hover:shadow-xl transition-shadow"
            >
              <div className="card-body">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h2 className="card-title text-2xl text-[#00246B] mb-2">
                      {submission.assignmentTitle}
                    </h2>

                    <div className="flex gap-2 mb-3">
                      <div className={`badge ${
                        submission.status === 'graded' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-orange-100 text-orange-800'
                      } border-none`}>
                        {submission.status === 'graded' ? 'Graded' : 'Pending'}
                      </div>
                      {submission.status === 'graded' && (
                        <div className="badge bg-[#CADCFC] text-[#00246B] border-none">
                          Marks: {submission.marks}
                        </div>
                      )}
                    </div>

                    <div className="flex gap-4 text-sm text-gray-600 mb-3">
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4" />
                        <span>{submission.studentName}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>Submitted: {new Date(submission.submittedAt).toLocaleDateString()}</span>
                      </div>
                    </div>

                    <p className="text-gray-700 line-clamp-2">{submission.submissionText}</p>
                  </div>

                  <button
                    onClick={() => handleCheckSubmission(submission)}
                    className="btn btn-sm bg-[#00246B] text-white"
                  >
                    {submission.status === 'graded' ? 'View/Edit' : 'Grade'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Grading Modal */}
      {showModal && selectedSubmission && (
        <div className="modal modal-open">
          <div className="modal-box max-w-4xl bg-white">
            <h3 className="font-bold text-2xl text-[#00246B] mb-4">
              Grade Submission
            </h3>

            <div className="bg-[#CADCFC]/20 p-4 rounded-lg mb-4">
              <p className="text-sm"><strong>Student:</strong> {selectedSubmission.studentName}</p>
              <p className="text-sm"><strong>Assignment:</strong> {selectedSubmission.assignmentTitle}</p>
              <p className="text-sm"><strong>Submitted:</strong> {new Date(selectedSubmission.submittedAt).toLocaleDateString()}</p>
            </div>

            <div className="mb-4">
              <h4 className="font-semibold text-lg text-[#00246B] mb-2">Student's Answer:</h4>
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 max-h-64 overflow-y-auto">
                <p className="whitespace-pre-wrap">{selectedSubmission.submissionText}</p>
              </div>
            </div>

            <form onSubmit={handleGradeSubmission} className="space-y-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">Marks</span>
                </label>
                <input
                  type="number"
                  value={marks}
                  onChange={(e) => setMarks(e.target.value)}
                  className="input input-bordered"
                  placeholder="Enter marks (e.g., 85)"
                  min="0"
                  max="100"
                  required
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">Feedback</span>
                </label>
                <textarea
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  className="textarea textarea-bordered h-32"
                  placeholder="Provide feedback to the student..."
                  required
                />
              </div>

              <div className="modal-action">
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false)
                    setSelectedSubmission(null)
                    setMarks('')
                    setFeedback('')
                  }}
                  className="btn btn-outline"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn bg-[#00246B] text-white"
                >
                  Submit Grade
                </button>
              </div>
            </form>
          </div>
          <div className="modal-backdrop" onClick={() => {
            setShowModal(false)
            setSelectedSubmission(null)
            setMarks('')
            setFeedback('')
          }}></div>
        </div>
      )}
    </div>
  )
}

export default CheckAssignment
