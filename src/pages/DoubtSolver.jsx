import React, { useState, use } from 'react'
import { AuthContext } from '../context/AuthContext'
import { Upload, Camera, Loader, CheckCircle, AlertCircle } from 'lucide-react'
import toast from 'react-hot-toast'
import ReactMarkdown from 'react-markdown'

const DoubtSolver = () => {
  const { user } = use(AuthContext)
  const [selectedImage, setSelectedImage] = useState(null)
  const [imagePreview, setImagePreview] = useState(null)
  const [loading, setLoading] = useState(false)
  const [solution, setSolution] = useState(null)
  const [error, setError] = useState(null)

  const handleImageSelect = (e) => {
    const file = e.target.files[0]
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error('Image size should be less than 5MB')
        return
      }

      setSelectedImage(file)
      setError(null)
      
      // Create preview
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSolveDoubt = async () => {
    if (!selectedImage) {
      toast.error('Please select an image first')
      return
    }

    setLoading(true)
    setError(null)
    setSolution(null)

    try {
      // Convert image to base64
      const reader = new FileReader()
      reader.onloadend = async () => {
        const base64Image = reader.result.split(',')[1]

        try {
          const response = await fetch('http://localhost:3000/doubt-solver', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              image: base64Image,
              studentId: user.uid,
              studentName: user.displayName,
              studentEmail: user.email
            })
          })

          if (response.ok) {
            const data = await response.json()
            setSolution(data.solution)
            toast.success('Solution generated successfully!')
          } else {
            const errorData = await response.json()
            setError(errorData.message || 'Failed to solve the doubt')
            toast.error('Failed to solve the doubt')
          }
        } catch (error) {
          console.error('Error solving doubt:', error)
          setError('Network error. Please try again.')
          toast.error('Error solving doubt')
        } finally {
          setLoading(false)
        }
      }
      reader.readAsDataURL(selectedImage)
    } catch (error) {
      console.error('Error processing image:', error)
      setError('Error processing image')
      toast.error('Error processing image')
      setLoading(false)
    }
  }

  const handleReset = () => {
    setSelectedImage(null)
    setImagePreview(null)
    setSolution(null)
    setError(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-[#00246B] rounded-full flex items-center justify-center">
              <Camera className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-[#00246B] mb-2">AI Doubt Solver</h1>
          <p className="text-gray-600 text-lg">Upload a photo of your question and get instant AI-powered solutions</p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Upload Section */}
          <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-[#CADCFC]">
            <h2 className="text-2xl font-semibold text-[#00246B] mb-4">Upload Question</h2>
            
            {!imagePreview ? (
              <div className="border-2 border-dashed border-[#CADCFC] rounded-lg p-8 text-center hover:border-[#00246B] transition-colors cursor-pointer">
                <label htmlFor="image-upload" className="cursor-pointer">
                  <Upload className="w-16 h-16 text-[#00246B] mx-auto mb-4" />
                  <p className="text-lg font-semibold text-[#00246B] mb-2">Click to upload image</p>
                  <p className="text-sm text-gray-500">or drag and drop</p>
                  <p className="text-xs text-gray-400 mt-2">PNG, JPG up to 5MB</p>
                </label>
                <input
                  id="image-upload"
                  type="file"
                  accept="image/*"
                  onChange={handleImageSelect}
                  className="hidden"
                />
              </div>
            ) : (
              <div className="space-y-4">
                <div className="relative">
                  <img
                    src={imagePreview}
                    alt="Question preview"
                    className="w-full rounded-lg border-2 border-[#CADCFC]"
                  />
                  <button
                    onClick={handleReset}
                    className="absolute top-2 right-2 bg-red-500 text-white px-3 py-1 rounded-lg text-sm hover:bg-red-600"
                  >
                    Remove
                  </button>
                </div>

                <button
                  onClick={handleSolveDoubt}
                  disabled={loading}
                  className="w-full btn bg-[#00246B] text-white hover:bg-[#00246B]/90 disabled:bg-gray-400"
                >
                  {loading ? (
                    <>
                      <Loader className="w-5 h-5 animate-spin mr-2" />
                      Solving...
                    </>
                  ) : (
                    <>
                      <CheckCircle className="w-5 h-5 mr-2" />
                      Solve My Doubt
                    </>
                  )}
                </button>
              </div>
            )}

            {/* Instructions */}
            <div className="mt-6 bg-[#CADCFC]/20 rounded-lg p-4">
              <h3 className="font-semibold text-[#00246B] mb-2">📋 Tips for best results:</h3>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• Ensure the question is clearly visible</li>
                <li>• Good lighting helps AI read better</li>
                <li>• Avoid blurry or angled images</li>
                <li>• Include any diagrams or figures</li>
                <li>• Works with Math, Physics, Chemistry, Coding, etc.</li>
              </ul>
            </div>
          </div>

          {/* Solution Section */}
          <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-[#CADCFC]">
            <h2 className="text-2xl font-semibold text-[#00246B] mb-4">Solution & Explanation</h2>
            
            {!solution && !error && !loading && (
              <div className="flex flex-col items-center justify-center h-96 text-gray-400">
                <Camera className="w-24 h-24 mb-4" />
                <p className="text-lg">Upload an image to get started</p>
              </div>
            )}

            {loading && (
              <div className="flex flex-col items-center justify-center h-96">
                <Loader className="w-16 h-16 text-[#00246B] animate-spin mb-4" />
                <p className="text-lg text-[#00246B] font-semibold">AI is analyzing your question...</p>
                <p className="text-sm text-gray-500 mt-2">This may take a few seconds</p>
              </div>
            )}

            {error && (
              <div className="bg-red-50 border-2 border-red-200 rounded-lg p-4">
                <div className="flex items-center gap-2 text-red-800 mb-2">
                  <AlertCircle className="w-5 h-5" />
                  <h3 className="font-semibold">Error</h3>
                </div>
                <p className="text-red-700">{error}</p>
                <button
                  onClick={handleReset}
                  className="mt-3 btn btn-sm bg-red-500 text-white hover:bg-red-600"
                >
                  Try Again
                </button>
              </div>
            )}

            {solution && (
              <div className="space-y-4 max-h-[600px] overflow-y-auto">
                <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded">
                  <div className="flex items-center gap-2 text-green-800">
                    <CheckCircle className="w-5 h-5" />
                    <h3 className="font-semibold">Solution Generated!</h3>
                  </div>
                </div>

                <div className="prose prose-sm max-w-none">
                  <ReactMarkdown
                    components={{
                      h1: ({...props}) => <h1 className="text-2xl font-bold text-[#00246B] mt-4 mb-2" {...props} />,
                      h2: ({...props}) => <h2 className="text-xl font-bold text-[#00246B] mt-3 mb-2" {...props} />,
                      h3: ({...props}) => <h3 className="text-lg font-semibold text-[#00246B] mt-2 mb-1" {...props} />,
                      p: ({...props}) => <p className="text-gray-700 mb-2 leading-relaxed" {...props} />,
                      ul: ({...props}) => <ul className="list-disc list-inside mb-2 text-gray-700" {...props} />,
                      ol: ({...props}) => <ol className="list-decimal list-inside mb-2 text-gray-700" {...props} />,
                      li: ({...props}) => <li className="mb-1" {...props} />,
                      code: ({inline, ...props}) => 
                        inline 
                          ? <code className="bg-gray-100 px-1 py-0.5 rounded text-sm font-mono text-red-600" {...props} />
                          : <code className="block bg-gray-100 p-3 rounded-lg text-sm font-mono overflow-x-auto mb-2" {...props} />,
                      strong: ({...props}) => <strong className="font-bold text-[#00246B]" {...props} />,
                    }}
                  >
                    {solution}
                  </ReactMarkdown>
                </div>

                <div className="pt-4 border-t-2 border-gray-200">
                  <button
                    onClick={handleReset}
                    className="btn bg-[#00246B] text-white hover:bg-[#00246B]/90"
                  >
                    Solve Another Question
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Features */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6 text-center border-2 border-[#CADCFC]">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <CheckCircle className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="font-semibold text-[#00246B] mb-2">Step-by-Step Solutions</h3>
            <p className="text-sm text-gray-600">Get detailed explanations for each step</p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 text-center border-2 border-[#CADCFC]">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Camera className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="font-semibold text-[#00246B] mb-2">Multi-Subject Support</h3>
            <p className="text-sm text-gray-600">Math, Physics, Chemistry, Coding & more</p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 text-center border-2 border-[#CADCFC]">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Loader className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="font-semibold text-[#00246B] mb-2">Instant Results</h3>
            <p className="text-sm text-gray-600">Get answers in seconds with AI power</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DoubtSolver
