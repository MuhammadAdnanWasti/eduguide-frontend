import React, { useState, useEffect, use } from 'react'
import { Trophy, Calendar, TrendingUp } from 'lucide-react'
import { AuthContext } from '../context/AuthContext'

const PracticeExamResults = () => {
  const { user } = use(AuthContext)
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user) {
      fetchResults()
    }
  }, [user])

  const fetchResults = async () => {
    try {
      const response = await fetch(`http://localhost:3000/practice-exam/results/${user.uid}`)
      if (response.ok) {
        const data = await response.json()
        setResults(data)
      }
    } catch (error) {
      console.error('Error fetching results:', error)
    } finally {
      setLoading(false)
    }
  }

  const getGradeColor = (percentage) => {
    if (percentage >= 80) return 'text-green-600 bg-green-100'
    if (percentage >= 60) return 'text-yellow-600 bg-yellow-100'
    return 'text-red-600 bg-red-100'
  }

  const getGrade = (percentage) => {
    if (percentage >= 90) return 'A+'
    if (percentage >= 80) return 'A'
    if (percentage >= 70) return 'B'
    if (percentage >= 60) return 'C'
    if (percentage >= 50) return 'D'
    return 'F'
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    )
  }

  const averageScore = results.length > 0
    ? results.reduce((acc, r) => acc + r.percentage, 0) / results.length
    : 0

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-[#00246B] flex items-center gap-3">
          <Trophy className="w-8 h-8" />
          Practice Exam Results
        </h1>
        <p className="text-gray-600 mt-2">Track your practice exam performance</p>
      </div>

      {results.length > 0 && (
        <div className="stats shadow mb-6 w-full">
          <div className="stat">
            <div className="stat-figure text-[#00246B]">
              <Trophy className="w-8 h-8" />
            </div>
            <div className="stat-title">Total Exams Taken</div>
            <div className="stat-value text-[#00246B]">{results.length}</div>
          </div>
          
          <div className="stat">
            <div className="stat-figure text-green-600">
              <TrendingUp className="w-8 h-8" />
            </div>
            <div className="stat-title">Average Score</div>
            <div className="stat-value text-green-600">{averageScore.toFixed(1)}%</div>
          </div>

          <div className="stat">
            <div className="stat-title">Best Score</div>
            <div className="stat-value text-blue-600">
              {Math.max(...results.map(r => r.percentage)).toFixed(1)}%
            </div>
          </div>
        </div>
      )}

      {results.length === 0 ? (
        <div className="card bg-white shadow-lg">
          <div className="card-body items-center text-center py-16">
            <Trophy className="w-16 h-16 text-gray-300 mb-4" />
            <h3 className="text-2xl font-semibold text-gray-600 mb-2">No Exam Results Yet</h3>
            <p className="text-gray-500">Take a practice exam to see your results here</p>
          </div>
        </div>
      ) : (
        <div className="grid gap-4">
          {results.map((result) => (
            <div key={result._id} className="card bg-white shadow-lg border-l-4 border-[#00246B]">
              <div className="card-body">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-[#00246B] mb-2">{result.topic}</h3>
                    <div className="flex items-center gap-4 mb-3">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-gray-500" />
                        <span className="text-sm text-gray-600">
                          {new Date(result.submittedAt).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <div>
                        <span className="text-2xl font-bold text-[#00246B]">
                          {result.score}/{result.totalQuestions}
                        </span>
                        <span className="text-gray-600 ml-2">correct</span>
                      </div>
                      
                      <div className={`badge badge-lg ${getGradeColor(result.percentage)} font-bold`}>
                        {result.percentage.toFixed(1)}%
                      </div>
                      
                      <div className={`badge badge-lg ${getGradeColor(result.percentage)} font-bold`}>
                        Grade: {getGrade(result.percentage)}
                      </div>
                    </div>

                    {result.percentage >= 60 ? (
                      <div className="mt-3 text-sm text-green-700 font-semibold">
                        ✓ Passed
                      </div>
                    ) : (
                      <div className="mt-3 text-sm text-red-700 font-semibold">
                        ✗ Failed - Keep practicing!
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default PracticeExamResults
