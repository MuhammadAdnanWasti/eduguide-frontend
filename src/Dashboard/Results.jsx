import React, { useState, useEffect, use } from 'react'
import { AuthContext } from '../context/AuthContext'
import { FileText, Calendar, Award, MessageSquare, Clock } from 'lucide-react'

const Results = () => {
  const { user } = use(AuthContext)
  const [submissions, setSubmissions] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user?.uid) {
      fetchResults()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.uid])

  const fetchResults = async () => {
    try {
      const response = await fetch(`http://localhost:3000/submissions/student/${user.uid}`)
      if (response.ok) {
        const data = await response.json()
        setSubmissions(data)
      }
    } catch (error) {
      console.error('Error fetching results:', error)
    } finally {
      setLoading(false)
    }
  }

  const calculateAverageMarks = () => {
    const gradedSubmissions = submissions.filter(s => 
      (s.phase1Status === 'graded' || s.status === 'graded') || s.phase2Status === 'completed'
    )
    if (gradedSubmissions.length === 0) return 0
    
    let totalMarks = 0
    let totalMaxMarks = 0
    
    gradedSubmissions.forEach(s => {
      // Phase 1 marks (out of 100)
      if (s.phase1Marks !== null && s.phase1Marks !== undefined) {
        totalMarks += s.phase1Marks
        totalMaxMarks += 100
      } else if (s.marks !== null && s.marks !== undefined) {
        // Backward compatibility
        totalMarks += s.marks
        totalMaxMarks += 100
      }
      
      // Phase 2 marks (out of 10, convert to percentage)
      if (s.phase2Score !== null && s.phase2Score !== undefined) {
        totalMarks += (s.phase2Score / s.phase2MaxScore) * 100
        totalMaxMarks += 100
      }
    })
    
    if (totalMaxMarks === 0) return 0
    return ((totalMarks / totalMaxMarks) * 100).toFixed(2)
  }

  const getGradedCount = () => {
    return submissions.filter(s => 
      (s.phase1Status === 'graded' || s.status === 'graded') || s.phase2Status === 'completed'
    ).length
  }

  const getPendingCount = () => {
    return submissions.filter(s => 
      (s.phase1Status === 'pending' || s.status === 'pending') && s.phase2Status !== 'completed'
    ).length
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
        <h1 className="text-4xl font-bold text-[#00246B] mb-2">My Results</h1>
        <p className="text-gray-600">View your assignment grades and feedback</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow-md border-2 border-[#CADCFC] p-4">
          <div className="flex items-center gap-3">
            <FileText className="w-8 h-8 text-[#00246B]" />
            <div>
              <p className="text-2xl font-bold text-[#00246B]">{submissions.length}</p>
              <p className="text-sm text-gray-600">Total Submitted</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md border-2 border-[#CADCFC] p-4">
          <div className="flex items-center gap-3">
            <Award className="w-8 h-8 text-green-600" />
            <div>
              <p className="text-2xl font-bold text-green-600">
                {getGradedCount()}
              </p>
              <p className="text-sm text-gray-600">Graded</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md border-2 border-[#CADCFC] p-4">
          <div className="flex items-center gap-3">
            <Clock className="w-8 h-8 text-orange-600" />
            <div>
              <p className="text-2xl font-bold text-orange-600">
                {getPendingCount()}
              </p>
              <p className="text-sm text-gray-600">Pending</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md border-2 border-[#CADCFC] p-4">
          <div className="flex items-center gap-3">
            <Award className="w-8 h-8 text-[#00246B]" />
            <div>
              <p className="text-2xl font-bold text-[#00246B]">{calculateAverageMarks()}%</p>
              <p className="text-sm text-gray-600">Average Score</p>
            </div>
          </div>
        </div>
      </div>

      {/* Results List */}
      {submissions.length === 0 ? (
        <div className="card bg-white shadow-lg border-2 border-[#CADCFC]">
          <div className="card-body items-center text-center py-16">
            <FileText className="w-16 h-16 text-gray-400 mb-4" />
            <h3 className="text-xl font-semibold text-gray-600">No results yet</h3>
            <p className="text-gray-500">Submit assignments to see your results here</p>
          </div>
        </div>
      ) : (
        <div className="grid gap-4">
          {submissions.map((submission) => {
            const phase1Marks = submission.phase1Marks ?? submission.marks
            const phase1Status = submission.phase1Status ?? submission.status
            const phase1Feedback = submission.phase1Feedback ?? submission.feedback
            const hasPhase2 = submission.phase2Status === 'completed'
            
            // Calculate total marks (Phase 1 out of 100 + Phase 2 out of 10)
            let totalDisplay = null
            if (phase1Marks !== null && phase1Marks !== undefined && hasPhase2) {
              // Both phases graded: Average them
              const phase1Percent = phase1Marks
              const phase2Percent = (submission.phase2Score / submission.phase2MaxScore) * 100
              totalDisplay = ((phase1Percent + phase2Percent) / 2).toFixed(1)
            } else if (phase1Marks !== null && phase1Marks !== undefined) {
              // Only phase 1 graded
              totalDisplay = phase1Marks
            } else if (hasPhase2) {
              // Only phase 2 completed
              totalDisplay = ((submission.phase2Score / submission.phase2MaxScore) * 100).toFixed(1)
            }

            return (
              <div
                key={submission._id}
                className="card bg-white shadow-lg border-2 border-[#CADCFC]"
              >
                <div className="card-body">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <h2 className="card-title text-2xl text-[#00246B] mb-2">
                        {submission.assignmentTitle}
                      </h2>

                      <div className="flex gap-2 mb-3">
                        <div className={`badge ${
                          (phase1Status === 'graded' || hasPhase2)
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-orange-100 text-orange-800'
                        } border-none`}>
                          {(phase1Status === 'graded' || hasPhase2) ? 'Graded' : 'Pending'}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Calendar className="w-4 h-4" />
                        <span>Submitted: {new Date(submission.submittedAt).toLocaleDateString()}</span>
                      </div>
                    </div>

                    {totalDisplay !== null && (
                      <div className="text-right">
                        <div className="text-4xl font-bold text-[#00246B]">
                          {totalDisplay}%
                        </div>
                        <div className="text-sm text-gray-600">Overall Score</div>
                      </div>
                    )}
                  </div>

                  {(phase1Status === 'graded' || hasPhase2) ? (
                    <>
                      <div className="divider"></div>
                      
                      <div className="space-y-4">
                        {/* Phase 1 Results */}
                        <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4">
                          <h3 className="font-semibold text-[#00246B] mb-2 flex items-center gap-2">
                            <FileText className="w-5 h-5" />
                            Phase 1: Text Submission
                          </h3>
                          
                          {phase1Status === 'graded' ? (
                            <>
                              <div className="flex items-center gap-4 mb-2">
                                <div className="text-2xl font-bold text-[#00246B]">
                                  {phase1Marks}/100
                                </div>
                              </div>
                              
                              {phase1Feedback && (
                                <div>
                                  <div className="flex items-center gap-2 mb-2">
                                    <MessageSquare className="w-4 h-4 text-[#00246B]" />
                                    <span className="font-semibold text-sm">Teacher's Feedback:</span>
                                  </div>
                                  <div className="bg-white p-3 rounded border border-blue-200">
                                    <p className="text-sm text-gray-700">{phase1Feedback}</p>
                                  </div>
                                </div>
                              )}
                              
                              {submission.gradedAt && (
                                <div className="text-xs text-gray-500 mt-2">
                                  Graded on: {new Date(submission.gradedAt).toLocaleDateString()}
                                </div>
                              )}
                            </>
                          ) : (
                            <div className="flex items-center gap-2 text-orange-700">
                              <Clock className="w-4 h-4" />
                              <p className="text-sm font-semibold">Pending review by teacher</p>
                            </div>
                          )}
                        </div>

                        {/* Phase 2 Results */}
                        {hasPhase2 && (
                          <div className="bg-green-50 border-2 border-green-200 rounded-lg p-4">
                            <h3 className="font-semibold text-green-800 mb-3 flex items-center gap-2">
                              <Award className="w-5 h-5" />
                              Phase 2: MCQ (Auto-Graded by AI)
                            </h3>
                            
                            <div className="flex items-center gap-4 mb-3">
                              <div className="text-2xl font-bold text-green-800">
                                {submission.phase2Score}/{submission.phase2MaxScore}
                              </div>
                              <div className="text-sm text-green-700">
                                ({((submission.phase2Score / submission.phase2MaxScore) * 100).toFixed(1)}%)
                              </div>
                            </div>

                            {/* MCQ Results Details */}
                            {submission.phase2Results && (
                              <div className="space-y-2 mt-3">
                                <p className="text-sm font-semibold text-green-800">Question Results:</p>
                                <div className="grid grid-cols-5 gap-2">
                                  {submission.phase2Results.map((result, idx) => (
                                    <div
                                      key={idx}
                                      className={`text-center p-2 rounded text-xs font-semibold ${
                                        result.isCorrect
                                          ? 'bg-green-200 text-green-900'
                                          : 'bg-red-200 text-red-900'
                                      }`}
                                    >
                                      Q{idx + 1}: {result.isCorrect ? '✓' : '✗'}
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}

                            {submission.phase2SubmittedAt && (
                              <div className="text-xs text-gray-500 mt-2">
                                Completed on: {new Date(submission.phase2SubmittedAt).toLocaleDateString()}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </>
                  ) : (
                    <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                      <div className="flex items-center gap-2 text-orange-800">
                        <Clock className="w-5 h-5" />
                        <p className="font-semibold">Status: Pending</p>
                      </div>
                      <p className="text-sm text-orange-700 mt-1">
                        Your assignment is being reviewed. Results will be published soon.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default Results
