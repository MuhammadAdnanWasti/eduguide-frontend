import React, { useState } from 'react'
import { Brain, Sparkles, Loader2 } from 'lucide-react'
import toast from 'react-hot-toast'

const CareerAdvice = () => {
  const [formData, setFormData] = useState({
    name: '',
    currentRole: '',
    currentCountry: '',
    skills: '',
    careerGoals: ''
  })
  const [advice, setAdvice] = useState('')
  const [loading, setLoading] = useState(false)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setAdvice('')

    try {
      const response = await fetch('http://localhost:3000/career-advice', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      })

      if (!response.ok) {
        throw new Error('Failed to generate career advice')
      }

      const data = await response.json()
      setAdvice(data.advice)
      toast.success('Career advice generated successfully!')
    } catch (error) {
      console.error('Error generating advice:', error)
      toast.error('Failed to generate career advice. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 rounded-full bg-[#00246B] flex items-center justify-center">
              <Brain className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-[#00246B] mb-2 flex items-center justify-center gap-3">
            AI Career Advisor
            <Sparkles className="w-8 h-8 text-yellow-500" />
          </h1>
          <p className="text-gray-600 text-lg">Get personalized career advice powered by AI</p>
        </div>

        <div className="card bg-white shadow-xl mb-8">
          <div className="card-body">
            <form onSubmit={handleSubmit}>
              <div className="space-y-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold text-[#00246B]">Your Name *</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="e.g., John Doe"
                    className="input input-bordered w-full focus:border-[#00246B]"
                    required
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-[#00246B]">Current Role *</span>
                    </label>
                    <input
                      type="text"
                      name="currentRole"
                      value={formData.currentRole}
                      onChange={handleInputChange}
                      placeholder="e.g., Software Developer"
                      className="input input-bordered w-full focus:border-[#00246B]"
                      required
                    />
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold text-[#00246B]">Current Country *</span>
                    </label>
                    <input
                      type="text"
                      name="currentCountry"
                      value={formData.currentCountry}
                      onChange={handleInputChange}
                      placeholder="e.g., United States"
                      className="input input-bordered w-full focus:border-[#00246B]"
                      required
                    />
                  </div>
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold text-[#00246B]">Skills (comma separated) *</span>
                  </label>
                  <input
                    type="text"
                    name="skills"
                    value={formData.skills}
                    onChange={handleInputChange}
                    placeholder="e.g., JavaScript, React, Node.js, Python"
                    className="input input-bordered w-full focus:border-[#00246B]"
                    required
                  />
                  <label className="label">
                    <span className="label-text-alt text-gray-500">Separate multiple skills with commas</span>
                  </label>
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold text-[#00246B]">Your Career Goals *</span>
                  </label>
                  <textarea
                    name="careerGoals"
                    value={formData.careerGoals}
                    onChange={handleInputChange}
                    placeholder="Describe your career aspirations, what you want to achieve, positions you're aiming for, industries you're interested in, etc."
                    className="textarea textarea-bordered h-32 focus:border-[#00246B]"
                    required
                  />
                </div>
              </div>

              <div className="card-actions justify-end mt-6">
                <button
                  type="submit"
                  disabled={loading}
                  className="btn bg-[#00246B] text-white hover:bg-[#00246B]/90 w-full md:w-auto"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Generating Advice...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5" />
                      Get Career Advice
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>

        {advice && (
          <div className="card bg-white shadow-xl border-t-4 border-[#00246B]">
            <div className="card-body">
              <h2 className="card-title text-2xl text-[#00246B] mb-4">
                Your Personalized Career Advice
              </h2>
              <div className="prose max-w-none">
                <div className="whitespace-pre-wrap text-gray-700 leading-relaxed">
                  {advice}
                </div>
              </div>
            </div>
          </div>
        )}

        {loading && (
          <div className="flex flex-col items-center justify-center py-12">
            <Loader2 className="w-12 h-12 text-[#00246B] animate-spin mb-4" />
            <p className="text-gray-600 text-lg">Analyzing your profile and generating personalized advice...</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default CareerAdvice
