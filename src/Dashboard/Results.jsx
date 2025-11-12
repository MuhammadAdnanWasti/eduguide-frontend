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
    const gradedSubmissions = submissions.filter(s => s.status === 'graded')
    if (gradedSubmissions.length === 0) return 0
    const total = gradedSubmissions.reduce((sum, s) => sum + s.marks, 0)
    return (total / gradedSubmissions.length).toFixed(2)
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
                {submissions.filter(s => s.status === 'graded').length}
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
                {submissions.filter(s => s.status === 'pending').length}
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
          {submissions.map((submission) => (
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
                        submission.status === 'graded' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-orange-100 text-orange-800'
                      } border-none`}>
                        {submission.status === 'graded' ? 'Graded' : 'Pending'}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Calendar className="w-4 h-4" />
                      <span>Submitted: {new Date(submission.submittedAt).toLocaleDateString()}</span>
                    </div>
                  </div>

                  {submission.status === 'graded' && (
                    <div className="text-right">
                      <div className="text-4xl font-bold text-[#00246B]">
                        {submission.marks}
                      </div>
                      <div className="text-sm text-gray-600">out of 100</div>
                    </div>
                  )}
                </div>

                {submission.status === 'graded' ? (
                  <>
                    <div className="divider"></div>
                    
                    <div className="space-y-3">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <MessageSquare className="w-5 h-5 text-[#00246B]" />
                          <h3 className="font-semibold text-[#00246B]">Teacher's Feedback:</h3>
                        </div>
                        <div className="bg-[#CADCFC]/20 p-4 rounded-lg">
                          <p className="text-gray-700">{submission.feedback}</p>
                        </div>
                      </div>

                      {submission.gradedAt && (
                        <div className="text-sm text-gray-500">
                          Graded on: {new Date(submission.gradedAt).toLocaleDateString()}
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
          ))}
        </div>
      )}
    </div>
  )
}

export default Results
