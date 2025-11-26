import React, { useState, use, useEffect } from 'react'
import { AuthContext } from '../context/AuthContext'
import useRole from '../hooks/useRole'
import { Plus, FileText, Calendar, Clock, Send, CheckCircle, Circle } from 'lucide-react'
import toast from 'react-hot-toast'

const Assignments = () => {
  const { user } = use(AuthContext)
  const { role, loading } = useRole()
  const [assignments, setAssignments] = useState([])
  const [submissions, setSubmissions] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [showSubmitModal, setShowSubmitModal] = useState(false)
  const [showPhase2Modal, setShowPhase2Modal] = useState(false)
  const [selectedAssignment, setSelectedAssignment] = useState(null)
  const [selectedSubmission, setSelectedSubmission] = useState(null)
  const [submissionText, setSubmissionText] = useState('')
  const [mcqQuestions, setMcqQuestions] = useState([])
  const [mcqAnswers, setMcqAnswers] = useState({})
  const [loadingMCQs, setLoadingMCQs] = useState(false)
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [role, user.uid])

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

  const getSubmissionForAssignment = (assignmentId) => {
    return submissions.find(sub => sub.assignmentId === assignmentId)
  }

  const calculateProgress = (submission) => {
    if (!submission) return 0
    
    let progress = 0
    // Phase 1: 50%
    if (submission.phase1Text || submission.submissionText) {
      progress += 50
    }
    // Phase 2: 50%
    if (submission.phase2Status === 'completed') {
      progress += 50
    }
    return progress
  }

  const handleOpenSubmitModal = (assignment) => {
    setSelectedAssignment(assignment)
    setShowSubmitModal(true)
  }

  const handleOpenPhase2Modal = async (assignment, submission) => {
    setSelectedAssignment(assignment)
    setSelectedSubmission(submission)
    setLoadingMCQs(true)
    setShowPhase2Modal(true)

    try {
      const response = await fetch(`http://localhost:3000/assignments/${assignment._id}/generate-mcqs`, {
        method: 'POST'
      })
      
      if (response.ok) {
        const questions = await response.json()
        console.log('MCQ Questions received:', questions)
        setMcqQuestions(questions)
        setMcqAnswers({}) // Reset answers
      } else {
        const errorData = await response.json()
        console.error('Failed to load MCQs:', errorData)
        toast.error('Failed to load MCQ questions: ' + (errorData.message || 'Unknown error'))
        setShowPhase2Modal(false)
      }
    } catch (error) {
      console.error('Error loading MCQs:', error)
      toast.error('Error loading MCQ questions')
      setShowPhase2Modal(false)
    } finally {
      setLoadingMCQs(false)
    }
  }

  const handleMCQAnswerChange = (questionIndex, answer) => {
    setMcqAnswers(prev => ({
      ...prev,
      [questionIndex]: answer
    }))
  }

  const handleSubmitPhase2 = async (e) => {
    e.preventDefault()

    // Check if all questions are answered
    if (Object.keys(mcqAnswers).length !== mcqQuestions.length) {
      toast.error('Please answer all questions')
      return
    }

    // Convert answers object to array in order
    const answersArray = mcqQuestions.map((_, index) => mcqAnswers[index])

    console.log('Submitting Phase 2:', {
      submissionId: selectedSubmission._id,
      answers: answersArray
    })

    try {
      const response = await fetch(`http://localhost:3000/submissions/${selectedSubmission._id}/submit-phase2`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ answers: answersArray })
      })

      if (response.ok) {
        const data = await response.json()
        console.log('Phase 2 submission response:', data)
        toast.success(`Phase 2 completed! Score: ${data.score}/${data.maxScore}`)
        
        // Update submissions
        fetchSubmissions()
        
        // Close modal
        setShowPhase2Modal(false)
        setSelectedAssignment(null)
        setSelectedSubmission(null)
        setMcqQuestions([])
        setMcqAnswers({})
      } else {
        const errorData = await response.json()
        console.error('Phase 2 submission error:', errorData)
        toast.error('Failed to submit Phase 2: ' + (errorData.message || 'Unknown error'))
      }
    } catch (error) {
      console.error('Error submitting Phase 2:', error)
      toast.error('Error submitting Phase 2')
    }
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
          {assignments.map((assignment) => {
            const submission = getSubmissionForAssignment(assignment._id)
            const progress = calculateProgress(submission)
            
            return (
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

                      {/* Progress Bar for Students */}
                      {role === 'student' && submission && (
                        <div className="mt-4">
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-sm font-semibold text-[#00246B]">Progress</span>
                            <span className="text-sm font-bold text-[#00246B]">{progress}%</span>
                          </div>
                          <progress className="progress progress-primary w-full" value={progress} max="100"></progress>
                          
                          <div className="flex gap-4 mt-2 text-xs">
                            <div className="flex items-center gap-1">
                              {submission.phase1Text || submission.submissionText ? (
                                <CheckCircle className="w-4 h-4 text-green-600" />
                              ) : (
                                <Circle className="w-4 h-4 text-gray-400" />
                              )}
                              <span>Phase 1: Text</span>
                            </div>
                            <div className="flex items-center gap-1">
                              {submission.phase2Status === 'completed' ? (
                                <CheckCircle className="w-4 h-4 text-green-600" />
                              ) : (
                                <Circle className="w-4 h-4 text-gray-400" />
                              )}
                              <span>Phase 2: MCQ</span>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                    
                    {role === 'student' && (
                      <div className="flex flex-col gap-2">
                        <button 
                          className="btn btn-sm bg-[#00246B] text-white"
                          onClick={() => handleOpenSubmitModal(assignment)}
                          disabled={submission && (submission.phase1Text || submission.submissionText)}
                        >
                          {submission && (submission.phase1Text || submission.submissionText) ? 'Phase 1 Done' : 'Submit Phase 1'}
                        </button>
                        
                        {submission && (submission.phase1Text || submission.submissionText) && (
                          <button 
                            className="btn btn-sm bg-green-600 text-white hover:bg-green-700"
                            onClick={() => handleOpenPhase2Modal(assignment, submission)}
                            disabled={submission.phase2Status === 'completed'}
                          >
                            {submission.phase2Status === 'completed' ? 'Phase 2 Done' : 'Start Phase 2'}
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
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
              Phase 1: Text Submission - {selectedAssignment.title}
            </h3>
            
            <div className="bg-[#CADCFC]/20 p-4 rounded-lg mb-4">
              <p className="text-sm text-gray-600"><strong>Subject:</strong> {selectedAssignment.subject}</p>
              <p className="text-sm text-gray-600"><strong>Due Date:</strong> {new Date(selectedAssignment.dueDate).toLocaleDateString()}</p>
              <p className="text-sm text-orange-600 mt-2">📝 After submitting Phase 1, you'll unlock Phase 2 with 10 MCQ questions</p>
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
                    ⚠️ You can only submit Phase 1 once. Please review your answer before submitting.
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
                  Submit Phase 1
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

      {/* Phase 2 MCQ Modal */}
      {showPhase2Modal && selectedAssignment && (
        <div className="modal modal-open">
          <div className="modal-box max-w-4xl bg-white max-h-[90vh] overflow-y-auto">
            <h3 className="font-bold text-2xl text-[#00246B] mb-4">
              Phase 2: MCQ Questions - {selectedAssignment.title}
            </h3>
            
            <div className="bg-green-50 border-l-4 border-green-600 p-4 rounded mb-4">
              <p className="text-sm text-green-800">
                ✅ Phase 1 completed! Now answer these 10 MCQ questions. Your answers will be auto-graded by AI.
              </p>
            </div>

            {loadingMCQs ? (
              <div className="flex flex-col items-center justify-center py-16">
                <span className="loading loading-spinner loading-lg text-[#00246B]"></span>
                <p className="mt-4 text-gray-600">Generating MCQ questions using AI...</p>
              </div>
            ) : mcqQuestions.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16">
                <p className="text-red-600 font-semibold">No questions loaded</p>
                <p className="text-gray-600 mt-2">Please close and try again</p>
              </div>
            ) : (
              <form onSubmit={handleSubmitPhase2} className="space-y-6">
                {mcqQuestions.map((q, index) => (
                  <div key={index} className="bg-white border-2 border-[#CADCFC] rounded-lg p-4">
                    <h4 className="font-semibold text-[#00246B] mb-3">
                      Question {index + 1}: {q.question}
                    </h4>
                    
                    <div className="space-y-2">
                      {q.options.map((option, optIndex) => {
                        const optionLabel = ['A', 'B', 'C', 'D'][optIndex]
                        return (
                          <label 
                            key={optIndex}
                            className={`flex items-center gap-3 p-3 rounded-lg border-2 cursor-pointer transition-all ${
                              mcqAnswers[index] === optionLabel 
                                ? 'border-[#00246B] bg-[#CADCFC]/20' 
                                : 'border-gray-200 hover:border-[#CADCFC]'
                            }`}
                          >
                            <input
                              type="radio"
                              name={`question-${index}`}
                              value={optionLabel}
                              checked={mcqAnswers[index] === optionLabel}
                              onChange={() => handleMCQAnswerChange(index, optionLabel)}
                              className="radio radio-primary"
                              required
                            />
                            <span className="font-medium text-[#00246B]">{optionLabel}.</span>
                            <span>{option}</span>
                          </label>
                        )
                      })}
                    </div>
                  </div>
                ))}

                <div className="modal-action sticky bottom-0 bg-white pt-4 border-t-2 border-gray-200">
                  <button
                    type="button"
                    onClick={() => {
                      setShowPhase2Modal(false)
                      setSelectedAssignment(null)
                      setSelectedSubmission(null)
                      setMcqQuestions([])
                      setMcqAnswers({})
                    }}
                    className="btn btn-outline"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn bg-green-600 text-white hover:bg-green-700"
                    disabled={Object.keys(mcqAnswers).length !== mcqQuestions.length}
                  >
                    <Send className="w-4 h-4 mr-2" />
                    Submit Phase 2 (Auto-Grade)
                  </button>
                </div>
              </form>
            )}
          </div>
          <div className="modal-backdrop" onClick={() => {
            if (!loadingMCQs) {
              setShowPhase2Modal(false)
              setSelectedAssignment(null)
              setSelectedSubmission(null)
              setMcqQuestions([])
              setMcqAnswers({})
            }
          }}></div>
        </div>
      )}
    </div>
  )
}

export default Assignments
