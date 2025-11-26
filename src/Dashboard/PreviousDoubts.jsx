import React, { useState, useEffect, use } from 'react'
import { AuthContext } from '../context/AuthContext'
import { Camera, Trash2, Eye, Calendar, Clock } from 'lucide-react'
import toast from 'react-hot-toast'
import ReactMarkdown from 'react-markdown'

const PreviousDoubts = () => {
  const { user } = use(AuthContext)
  const [doubts, setDoubts] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedDoubt, setSelectedDoubt] = useState(null)
  const [showModal, setShowModal] = useState(false)

  useEffect(() => {
    if (user?.uid) {
      fetchDoubts()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.uid])

  const fetchDoubts = async () => {
    try {
      const response = await fetch(`http://localhost:3000/doubts/student/${user.uid}`)
      if (response.ok) {
        const data = await response.json()
        setDoubts(data)
      }
    } catch (error) {
      console.error('Error fetching doubts:', error)
      toast.error('Failed to fetch doubts')
    } finally {
      setLoading(false)
    }
  }

  const handleViewDoubt = (doubt) => {
    setSelectedDoubt(doubt)
    setShowModal(true)
  }

  const handleDeleteDoubt = async (doubtId) => {
    if (!window.confirm('Are you sure you want to delete this doubt?')) {
      return
    }

    try {
      const response = await fetch(`http://localhost:3000/doubts/${doubtId}`, {
        method: 'DELETE'
      })

      if (response.ok) {
        setDoubts(doubts.filter(d => d._id !== doubtId))
        toast.success('Doubt deleted successfully')
        if (selectedDoubt?._id === doubtId) {
          setShowModal(false)
          setSelectedDoubt(null)
        }
      } else {
        toast.error('Failed to delete doubt')
      }
    } catch (error) {
      console.error('Error deleting doubt:', error)
      toast.error('Error deleting doubt')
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
        <h1 className="text-4xl font-bold text-[#00246B] mb-2">Previous Doubts</h1>
        <p className="text-gray-600">View all your previously solved doubts and their solutions</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow-md border-2 border-[#CADCFC] p-4">
          <div className="flex items-center gap-3">
            <Camera className="w-8 h-8 text-[#00246B]" />
            <div>
              <p className="text-2xl font-bold text-[#00246B]">{doubts.length}</p>
              <p className="text-sm text-gray-600">Total Doubts Solved</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md border-2 border-[#CADCFC] p-4">
          <div className="flex items-center gap-3">
            <Calendar className="w-8 h-8 text-green-600" />
            <div>
              <p className="text-2xl font-bold text-green-600">
                {doubts.filter(d => {
                  const solvedDate = new Date(d.solvedAt)
                  const today = new Date()
                  return solvedDate.toDateString() === today.toDateString()
                }).length}
              </p>
              <p className="text-sm text-gray-600">Solved Today</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md border-2 border-[#CADCFC] p-4">
          <div className="flex items-center gap-3">
            <Clock className="w-8 h-8 text-blue-600" />
            <div>
              <p className="text-2xl font-bold text-blue-600">
                {doubts.filter(d => {
                  const solvedDate = new Date(d.solvedAt)
                  const weekAgo = new Date()
                  weekAgo.setDate(weekAgo.getDate() - 7)
                  return solvedDate >= weekAgo
                }).length}
              </p>
              <p className="text-sm text-gray-600">This Week</p>
            </div>
          </div>
        </div>
      </div>

      {/* Doubts List */}
      {doubts.length === 0 ? (
        <div className="card bg-white shadow-lg border-2 border-[#CADCFC]">
          <div className="card-body items-center text-center py-16">
            <Camera className="w-16 h-16 text-gray-400 mb-4" />
            <h3 className="text-xl font-semibold text-gray-600">No doubts solved yet</h3>
            <p className="text-gray-500">Upload questions in the Doubt Solver to see them here</p>
          </div>
        </div>
      ) : (
        <div className="grid gap-4">
          {doubts.map((doubt) => (
            <div
              key={doubt._id}
              className="card bg-white shadow-lg border-2 border-[#CADCFC] hover:shadow-xl transition-shadow"
            >
              <div className="card-body">
                <div className="flex gap-4">
                  {/* Image Preview */}
                  <div className="flex-shrink-0">
                    <img
                      src={`data:image/jpeg;base64,${doubt.imageData}`}
                      alt="Question"
                      className="w-32 h-32 object-cover rounded-lg border-2 border-[#CADCFC]"
                    />
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <Camera className="w-5 h-5 text-[#00246B]" />
                          <h3 className="font-semibold text-[#00246B]">
                            Doubt solved on {new Date(doubt.solvedAt).toLocaleDateString()}
                          </h3>
                        </div>
                        
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            <span>{new Date(doubt.solvedAt).toLocaleDateString('en-US', { 
                              month: 'short', 
                              day: 'numeric', 
                              year: 'numeric' 
                            })}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            <span>{new Date(doubt.solvedAt).toLocaleTimeString('en-US', { 
                              hour: '2-digit', 
                              minute: '2-digit' 
                            })}</span>
                          </div>
                        </div>

                        {/* Solution Preview */}
                        <div className="mt-3 bg-gray-50 p-3 rounded-lg">
                          <p className="text-sm text-gray-700 line-clamp-2">
                            {doubt.solution.substring(0, 150)}...
                          </p>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleViewDoubt(doubt)}
                          className="btn btn-sm bg-[#00246B] text-white hover:bg-[#00246B]/90"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteDoubt(doubt._id)}
                          className="btn btn-sm bg-red-500 text-white hover:bg-red-600"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* View Doubt Modal */}
      {showModal && selectedDoubt && (
        <div className="modal modal-open">
          <div className="modal-box max-w-5xl bg-white max-h-[90vh] overflow-y-auto">
            <h3 className="font-bold text-2xl text-[#00246B] mb-4">
              Doubt Solved - {new Date(selectedDoubt.solvedAt).toLocaleDateString()}
            </h3>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Question Image */}
              <div>
                <h4 className="font-semibold text-[#00246B] mb-2">Question:</h4>
                <img
                  src={`data:image/jpeg;base64,${selectedDoubt.imageData}`}
                  alt="Question"
                  className="w-full rounded-lg border-2 border-[#CADCFC]"
                />
                <div className="mt-3 flex items-center gap-4 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>{new Date(selectedDoubt.solvedAt).toLocaleDateString('en-US', { 
                      month: 'long', 
                      day: 'numeric', 
                      year: 'numeric' 
                    })}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{new Date(selectedDoubt.solvedAt).toLocaleTimeString('en-US', { 
                      hour: '2-digit', 
                      minute: '2-digit' 
                    })}</span>
                  </div>
                </div>
              </div>

              {/* Solution */}
              <div>
                <h4 className="font-semibold text-[#00246B] mb-2">Solution:</h4>
                <div className="bg-gray-50 p-4 rounded-lg max-h-[500px] overflow-y-auto">
                  <div className="prose prose-sm max-w-none">
                    <ReactMarkdown
                      components={{
                        h1: ({...props}) => <h1 className="text-xl font-bold text-[#00246B] mt-3 mb-2" {...props} />,
                        h2: ({...props}) => <h2 className="text-lg font-bold text-[#00246B] mt-2 mb-1" {...props} />,
                        h3: ({...props}) => <h3 className="text-base font-semibold text-[#00246B] mt-2 mb-1" {...props} />,
                        p: ({...props}) => <p className="text-gray-700 mb-2 leading-relaxed text-sm" {...props} />,
                        ul: ({...props}) => <ul className="list-disc list-inside mb-2 text-gray-700 text-sm" {...props} />,
                        ol: ({...props}) => <ol className="list-decimal list-inside mb-2 text-gray-700 text-sm" {...props} />,
                        li: ({...props}) => <li className="mb-1" {...props} />,
                        code: ({inline, ...props}) => 
                          inline 
                            ? <code className="bg-gray-200 px-1 py-0.5 rounded text-xs font-mono text-red-600" {...props} />
                            : <code className="block bg-gray-200 p-2 rounded text-xs font-mono overflow-x-auto mb-2" {...props} />,
                        strong: ({...props}) => <strong className="font-bold text-[#00246B]" {...props} />,
                      }}
                    >
                      {selectedDoubt.solution}
                    </ReactMarkdown>
                  </div>
                </div>
              </div>
            </div>

            <div className="modal-action">
              <button
                onClick={() => handleDeleteDoubt(selectedDoubt._id)}
                className="btn bg-red-500 text-white hover:bg-red-600"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Delete Doubt
              </button>
              <button
                onClick={() => {
                  setShowModal(false)
                  setSelectedDoubt(null)
                }}
                className="btn bg-[#00246B] text-white hover:bg-[#00246B]/90"
              >
                Close
              </button>
            </div>
          </div>
          <div
            className="modal-backdrop"
            onClick={() => {
              setShowModal(false)
              setSelectedDoubt(null)
            }}
          ></div>
        </div>
      )}
    </div>
  )
}

export default PreviousDoubts
