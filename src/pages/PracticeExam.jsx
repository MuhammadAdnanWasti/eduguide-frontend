import React, { useState, use } from 'react'
import { Brain, BookOpen, CheckCircle, XCircle, Loader2, Trophy } from 'lucide-react'
import toast from 'react-hot-toast'
import { AuthContext } from '../context/AuthContext'

const PracticeExam = () => {
  const { user } = use(AuthContext)
  const [topic, setTopic] = useState('')
  const [questions, setQuestions] = useState([])
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState({})
  const [showResults, setShowResults] = useState(false)
  const [score, setScore] = useState(0)
  const [loading, setLoading] = useState(false)
  const [examStarted, setExamStarted] = useState(false)

  const topicOptions = [
    'JavaScript Programming',
    'Python Programming',
    'Data Structures and Algorithms',
    'Web Development',
    'Machine Learning',
    'Database Management',
    'Computer Networks',
    'Operating Systems',
    'Artificial Intelligence',
    'Cybersecurity'
  ]

  const handleGenerateExam = async () => {
    if (!topic) {
      toast.error('Please select a topic')
      return
    }

    setLoading(true)
    try {
      const response = await fetch('http://localhost:3000/practice-exam/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic })
      })

      if (!response.ok) {
        throw new Error('Failed to generate exam')
      }

      const data = await response.json()
      setQuestions(data.questions)
      setExamStarted(true)
      setCurrentQuestion(0)
      setSelectedAnswers({})
      setShowResults(false)
      toast.success('Practice exam generated successfully!')
    } catch (error) {
      console.error('Error generating exam:', error)
      toast.error('Failed to generate exam. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleSelectAnswer = (answer) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [currentQuestion]: answer
    })
  }

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const handleSubmitExam = async () => {
    // Calculate score
    let correctCount = 0
    const answersArray = questions.map((q, index) => ({
      questionIndex: index,
      question: q.question,
      selectedAnswer: selectedAnswers[index] || 'Not Answered',
      correctAnswer: q.correctAnswer,
      isCorrect: selectedAnswers[index] === q.correctAnswer
    }))

    answersArray.forEach(answer => {
      if (answer.isCorrect) correctCount++
    })

    setScore(correctCount)
    setShowResults(true)

    // Save to database
    try {
      const response = await fetch('http://localhost:3000/practice-exam/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentId: user.uid,
          studentName: user.displayName || user.name,
          studentEmail: user.email,
          topic,
          score: correctCount,
          totalQuestions: questions.length,
          answers: answersArray,
          submittedAt: new Date().toISOString()
        })
      })

      if (response.ok) {
        toast.success('Exam results saved!')
      }
    } catch (error) {
      console.error('Error saving exam results:', error)
      toast.error('Failed to save results')
    }
  }

  if (!examStarted) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-2xl mx-auto px-4">
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 rounded-full bg-[#00246B] flex items-center justify-center">
                <BookOpen className="w-8 h-8 text-white" />
              </div>
            </div>
            <h1 className="text-4xl font-bold text-[#00246B] mb-2">Practice Exam</h1>
            <p className="text-gray-600 text-lg">Put your skills to the test with AI-generated quizzes</p>
          </div>

          <div className="card bg-white shadow-xl">
            <div className="card-body">
              <h2 className="text-2xl font-bold text-[#00246B] mb-4">Select a Topic</h2>
              
              <div className="form-control mb-6">
                <label className="label">
                  <span className="label-text font-semibold text-[#00246B]">Choose your topic *</span>
                </label>
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="select select-bordered w-full focus:border-[#00246B]"
                  required
                >
                  <option value="">Select a topic...</option>
                  {topicOptions.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>

              <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-8">
                <p className="text-sm text-blue-800">
                  <strong>Note:</strong> This exam contains 10 multiple choice questions. 
                  You can navigate between questions and change your answers before submitting.
                </p>
              </div>

              <button
                onClick={handleGenerateExam}
                disabled={loading || !topic}
                className="btn bg-[#00246B] text-white hover:bg-[#00246B]/90 w-full"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Generating Exam...
                  </>
                ) : (
                  <>
                    <Brain className="w-5 h-5" />
                    Start Practice Exam
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (showResults) {
    const percentage = (score / questions.length) * 100
    const passed = percentage >= 60

    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4">
          <div className="card bg-white shadow-xl">
            <div className="card-body">
              <div className="text-center mb-6">
                <div className="flex justify-center mb-4">
                  <div className={`w-20 h-20 rounded-full flex items-center justify-center ${passed ? 'bg-green-500' : 'bg-red-500'}`}>
                    <Trophy className="w-10 h-10 text-white" />
                  </div>
                </div>
                <h2 className="text-3xl font-bold text-[#00246B] mb-2">Exam Results</h2>
                <p className="text-xl text-gray-600">Topic: {topic}</p>
              </div>

              <div className="stats shadow w-full mb-6">
                <div className="stat">
                  <div className="stat-title">Your Score</div>
                  <div className="stat-value text-[#00246B]">{score}/{questions.length}</div>
                  <div className="stat-desc">{percentage.toFixed(1)}%</div>
                </div>
                <div className="stat">
                  <div className="stat-title">Status</div>
                  <div className={`stat-value ${passed ? 'text-green-500' : 'text-red-500'}`}>
                    {passed ? 'Passed' : 'Failed'}
                  </div>
                  <div className="stat-desc">{passed ? 'Great job!' : 'Keep practicing!'}</div>
                </div>
              </div>

              <h3 className="text-xl font-bold text-[#00246B] mb-4">Answer Review</h3>
              
              <div className="space-y-4">
                {questions.map((q, index) => {
                  const userAnswer = selectedAnswers[index]
                  const isCorrect = userAnswer === q.correctAnswer
                  
                  return (
                    <div key={index} className={`p-4 rounded-lg border-2 ${isCorrect ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50'}`}>
                      <div className="flex items-start gap-3 mb-2">
                        {isCorrect ? (
                          <CheckCircle className="w-6 h-6 text-green-600 shrink-0 mt-1" />
                        ) : (
                          <XCircle className="w-6 h-6 text-red-600 shrink-0 mt-1" />
                        )}
                        <div className="flex-1">
                          <p className="font-semibold text-gray-800 mb-2">Q{index + 1}. {q.question}</p>
                          <p className="text-sm mb-1">
                            <strong>Your Answer:</strong> {userAnswer ? `${userAnswer}. ${q.options[userAnswer]}` : 'Not Answered'}
                          </p>
                          {!isCorrect && (
                            <p className="text-sm text-green-700">
                              <strong>Correct Answer:</strong> {q.correctAnswer}. {q.options[q.correctAnswer]}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>

              <div className="flex gap-4 mt-6">
                <button
                  onClick={() => {
                    setExamStarted(false)
                    setShowResults(false)
                    setQuestions([])
                    setSelectedAnswers({})
                    setScore(0)
                  }}
                  className="btn bg-[#00246B] text-white flex-1"
                >
                  Give Another Exam
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  const currentQ = questions[currentQuestion]
  const isAnswered = selectedAnswers[currentQuestion] !== undefined

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-3xl mx-auto px-4">
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <h2 className="text-2xl font-bold text-[#00246B]">{topic}</h2>
            <span className="text-lg font-semibold text-gray-600">
              Question {currentQuestion + 1} of {questions.length}
            </span>
          </div>
          <progress 
            className="progress progress-primary w-full" 
            value={currentQuestion + 1} 
            max={questions.length}
          ></progress>
        </div>

        <div className="card bg-white shadow-xl mb-6">
          <div className="card-body">
            <h3 className="text-xl font-bold text-gray-800 mb-6">{currentQ.question}</h3>
            
            <div className="space-y-3">
              {Object.entries(currentQ.options).map(([key, value]) => (
                <label
                  key={key}
                  className={`flex items-center p-4 rounded-lg border-2 cursor-pointer transition-all ${
                    selectedAnswers[currentQuestion] === key
                      ? 'border-[#00246B] bg-[#CADCFC]'
                      : 'border-gray-300 hover:border-[#00246B]'
                  }`}
                >
                  <input
                    type="radio"
                    name={`question-${currentQuestion}`}
                    value={key}
                    checked={selectedAnswers[currentQuestion] === key}
                    onChange={() => handleSelectAnswer(key)}
                    className="radio radio-primary mr-4"
                  />
                  <span className="font-semibold mr-2">{key}.</span>
                  <span>{value}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="flex justify-between items-center">
          <button
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            className="btn btn-outline"
          >
            Previous
          </button>

          <div className="text-sm text-gray-600">
            {Object.keys(selectedAnswers).length} of {questions.length} answered
          </div>

          {currentQuestion === questions.length - 1 ? (
            <button
              onClick={handleSubmitExam}
              className="btn bg-green-600 text-white hover:bg-green-700"
            >
              Submit Exam
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="btn bg-[#00246B] text-white"
            >
              Next
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default PracticeExam
